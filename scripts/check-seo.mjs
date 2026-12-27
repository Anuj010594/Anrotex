// Run after npm run build: node scripts/check-seo.mjs
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { render } from "../dist-ssr/entry-server.js";
import worker from "../worker/index.js";

const sitemap = await readFile("dist/sitemap.xml", "utf8");
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]));
const sitemapDates = new Map([...sitemap.matchAll(/<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)]
  .map(([, href, date]) => [href, date]));
assert(urls.length > 0, "The sitemap must contain public pages");
const titles = new Set();
const descriptions = new Set();
const pageLinks = new Map();
const checkedAssets = new Set();
const readAsset = async (path) => {
  if (!checkedAssets.has(path)) {
    await readFile(`dist${decodeURIComponent(path)}`);
    checkedAssets.add(path);
  }
};
const exampleImages = new Map([
  ["/blog/reduce-aws-costs", "/images/og/aws-cost-worksheet.png"],
  ["/blog/stopped-ec2-instance-charges", "/images/og/stopped-ec2-charges.png"],
  ["/blog/ecs-fargate-nat-gateway-vpc-endpoints", "/images/og/fargate-network-costs.png"],
  ["/blog/aws-lambda-rollback-github-actions", "/images/og/lambda-rollback.png"],
]);
const guideImages = new Map([
  ...exampleImages,
  ["/azure-consulting", "/images/og/azure-consulting.png"],
  ["/google-cloud-consulting", "/images/og/gcp-consulting.png"],
  ["/blog/cloud-run-minimum-instances-cost", "/images/og/cloud-run-minimum-instances.png"],
  ["/blog/azure-vm-stopped-vs-deallocated", "/images/og/azure-vm-billing.png"],
  ["/blog/cicd-best-practices", "/images/og/cicd-guide.png"],
  ["/blog/kubernetes-scaling-best-practices", "/images/og/kubernetes-scaling-guide.png"],
]);
const reviewedGuides = new Set([
  "/blog/reduce-aws-costs",
  "/blog/cicd-best-practices",
  "/blog/aws-lambda-rollback-github-actions",
  "/blog/kubernetes-scaling-best-practices",
]);
const manifest = JSON.parse(await readFile("dist/.vite/manifest.json", "utf8"));
const pageChunks = Object.entries(manifest)
  .filter(([key]) => key.startsWith("src/pages/"))
  .map(([, chunk]) => `/${chunk.file}`);
for (const url of urls) {
  const html = await readFile(`dist${url.pathname.replace(/\/$/, "")}/index.html`, "utf8");
  assert(html.includes(`rel="canonical" href="${url.href}"`), `Wrong canonical for ${url.pathname}`);
  assert.equal([...html.matchAll(/rel="canonical"/g)].length, 1, `Duplicate canonical: ${url.pathname}`);
  assert.equal(url.origin, "https://www.anrotex.com", `Wrong sitemap host: ${url.href}`);
  assert.match(url.pathname, /^\/(?:[a-z0-9-]+(?:\/[a-z0-9-]+)*)?$/, `Unclean canonical path: ${url.pathname}`);
  assert.match(html, /<html\b[^>]*lang="en"/, `Missing document language: ${url.pathname}`);
  assert.match(html, /name="viewport" content="width=device-width, initial-scale=1/, `Missing mobile viewport: ${url.pathname}`);
  const headings = [...html.matchAll(/<h([1-6])\b/g)].map((match) => Number(match[1]));
  assert.equal(headings[0], 1, `Start the heading hierarchy with H1: ${url.pathname}`);
  headings.forEach((level, index) => {
    assert(index === 0 || level <= headings[index - 1] + 1, `Skipped heading level: ${url.pathname}`);
  });
  assert.doesNotMatch(html, /<!--\$[!?]-->|Loading page…/, `Incomplete prerender: ${url.pathname}`);
  const preloads = [...html.matchAll(/rel="modulepreload"[^>]*href="([^"]+)"/g)].map((match) => match[1]);
  const styles = [...html.matchAll(/rel="stylesheet"[^>]*href="([^"]+)"/g)].map((match) => match[1]);
  const inlineStyles = [...html.matchAll(/<style data-stylesheet="([^"]+)">([\s\S]*?)<\/style>/g)];
  for (const [, file, css] of inlineStyles) {
    let expected = await readFile(`dist${file}`, "utf8");
    for (const [asset, type] of [["/fonts/geist-latin.woff2", "font/woff2"], ["/images/studio/sculpture-paper.webp", "image/webp"]]) {
      const bytes = await readFile(`dist${asset}`);
      const data = `data:${type};base64,${bytes.toString("base64")}`;
      assert.equal(css.split(data).length, 2, `Embed the asset once: ${url.pathname} -> ${asset}`);
      assert(!css.includes(asset) && !html.includes(`href="${asset}"`), `Avoid a duplicate asset request: ${url.pathname} -> ${asset}`);
      expected = asset.endsWith(".webp")
        ? `:root{--anrotex-paper:url(${data})}` + expected.replaceAll(`url(${asset})`, "var(--anrotex-paper)")
        : expected.replaceAll(asset, data);
    }
    assert.equal(css, expected, `Incomplete shared styles: ${url.pathname}`);
    styles.push(file);
  }
  for (const css of manifest["index.html"].css ?? []) {
    assert(inlineStyles.some(([, file]) => file === `/${css}`), `Shared styles must arrive with the page: ${url.pathname}`);
  }
  assert.equal(styles.length, new Set(styles).size, `Duplicate page styles: ${url.pathname}`);
  for (const file of preloads) {
    const chunk = Object.values(manifest).find(chunk => `/${chunk.file}` === file);
    for (const css of chunk?.css ?? []) {
      assert(styles.includes(`/${css}`), `Missing initial page styles: ${url.pathname} -> ${css}`);
    }
  }
  assert.equal(pageChunks.filter((file) => preloads.includes(file)).length, 1, `Preload only the current page: ${url.pathname}`);
  assert.doesNotMatch(html, /fonts\.googleapis\.com|fonts\.gstatic\.com/, `External font request: ${url.pathname}`);
  assert.match(html, /<h1\b/, `Missing prerendered heading for ${url.pathname}`);
  assert(!html.includes("noindex"), `Public page is noindex: ${url.pathname}`);
  assert.equal([...html.matchAll(/<h1\b/g)].length, 1, `Expected one main heading: ${url.pathname}`);
  assert.equal([...html.matchAll(/id="main-content"/g)].length, 1, `Skip link needs one content target: ${url.pathname}`);
  assert(html.includes('href="#main-content"'), `Missing keyboard skip link: ${url.pathname}`);
  const policyNavigation = html.match(/<nav aria-label="Policies"[^>]*>(.*?)<\/nav>/s)?.[1];
  assert(policyNavigation, `Missing footer policies: ${url.pathname}`);
  for (const policy of ["/privacy-policy", "/terms-of-use", "/downloads-policy"]) {
    assert(policyNavigation.includes(`href="${policy}"`), `Missing ${policy} footer link: ${url.pathname}`);
  }
  const title = html.match(/<title\b[^>]*>([^<]+)<\/title>/)?.[1];
  assert(title && !titles.has(title), `Missing or duplicate title: ${url.pathname}`);
  titles.add(title);
  assert.match(html, /name="description" content="[^"]+"/, `Missing description: ${url.pathname}`);
  const description = html.match(/name="description" content="([^"]+)"/)?.[1];
  assert(!descriptions.has(description), `Duplicate description: ${url.pathname}`);
  descriptions.add(description);
  assert.equal([...html.matchAll(/<title\b/g)].length, 1, `Duplicate title: ${url.pathname}`);
  assert.equal([...html.matchAll(/name="description"/g)].length, 1, `Duplicate description tag: ${url.pathname}`);
  assert(html.includes(`property="og:url" content="${url.href}"`), `OG URL must match the canonical: ${url.pathname}`);
  assert.doesNotMatch(html, /(?:src|srcset|poster|href)="(?:http:|\/\/)/i, `Insecure or ambiguous URL: ${url.pathname}`);
  for (const [tag] of html.matchAll(/<img\b[^>]*>/g)) {
    assert.match(tag, /\balt="[^"]*"/, `Missing image alternative: ${url.pathname}`);
    assert.match(tag, /\bwidth="[1-9]\d*"/, `Reserve image width: ${url.pathname}`);
    assert.match(tag, /\bheight="[1-9]\d*"/, `Reserve image height: ${url.pathname}`);
  }
  for (const [tag] of html.matchAll(/<(?:img|source|video|script)\b[^>]*>/g)) {
    for (const [, path] of tag.matchAll(/(?:src|poster)="(\/[^"?#]+)(?:[?#][^"]*)?"/g)) await readAsset(path);
    const srcset = tag.match(/srcset="([^"]+)"/i)?.[1];
    for (const source of srcset?.split(",") ?? []) {
      const path = source.trim().split(/\s+/)[0];
      if (path.startsWith("/")) await readAsset(path);
    }
  }
  const image = html.match(/property="og:image" content="([^"]+)"/)?.[1];
  const expectedImage = new URL(guideImages.get(url.pathname) ?? "/og.png", url).href;
  assert.equal(image, expectedImage, `Wrong sharing image: ${url.pathname}`);
  assert(html.includes(`name="twitter:image" content="${image}"`), `Mismatched Twitter image: ${url.pathname}`);
  const imageAlt = html.match(/property="og:image:alt" content="([^"]+)"/)?.[1];
  assert(imageAlt, `Missing image description: ${url.pathname}`);
  assert(html.includes(`name="twitter:image:alt" content="${imageAlt}"`), `Mismatched image descriptions: ${url.pathname}`);
  const png = await readFile(`dist${new URL(image).pathname}`);
  if (exampleImages.has(url.pathname)) {
    const diagram = exampleImages.get(url.pathname);
    assert.equal(png.readUInt32BE(16), 1200);
    assert.equal(png.readUInt32BE(20), 630);
    assert(html.includes('id="example-summary"') && html.includes('Copy summary and link'));
    assert(html.includes(`src="${diagram}"`) && html.includes(`href="${diagram}" download`), `Missing diagram on ${url.pathname}`);
  }
  assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a", `Invalid PNG: ${image}`);
  assert(html.includes(`property="og:image:width" content="${png.readUInt32BE(16)}"`), `Wrong image width: ${url.pathname}`);
  assert(html.includes(`property="og:image:height" content="${png.readUInt32BE(20)}"`), `Wrong image height: ${url.pathname}`);
  const schemaTypes = new Set();
  for (const [, json] of html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)) {
    const schema = JSON.parse(json);
    assert(schema["@type"], `Invalid structured data: ${url.pathname}`);
    schemaTypes.add(schema["@type"]);
    if (schema["@id"] === `${url.href}#webpage`) assert.equal(schema.url, url.href, `Wrong structured page URL: ${url.pathname}`);
    if (schema["@type"] === "BlogPosting") {
      if (url.pathname === "/blog/aws-lambda-rollback-github-actions") {
        const video = schema.video;
        assert.equal(video?.["@type"], "VideoObject");
        assert.equal(video["@id"], url.href + "#watch-rollback");
        assert.equal(video.uploadDate, "2026-11-23");
        assert.equal(video.duration, "PT1M12S");
        assert(video.name && video.description.includes("simulated AWS responses"));
        for (const [attr, value] of [["poster", video.thumbnailUrl], ["src", video.contentUrl]]) {
          assert.equal(new URL(value).origin, url.origin);
          assert(html.includes(`${attr}="${new URL(value).pathname}"`), "Video schema must match the player");
        }
      }
      if (exampleImages.has(url.pathname) || ["/blog/fixed-price-aws-cost-audit", "/blog/scheduled-predictive-kubernetes-autoscaling",
        "/blog/ecs-fargate-task-keeps-stopping", "/blog/github-actions-aws-oidc-trust-policy"].includes(url.pathname)) {
        const modified = sitemapDates.get(url.href);
        assert(modified, "Missing article modification date");
        assert.equal(schema.dateModified, modified, "Article and sitemap modification dates must agree");
        const visibleDate = new Date(modified).toLocaleDateString("en-GB", { dateStyle: "long", timeZone: "UTC" });
        assert(html.replaceAll("<!-- -->", "").includes("Updated " + visibleDate), "Display the same article date as the sitemap");
      }
      assert.equal(schema.image, image, `Mismatched article image: ${url.pathname}`);
      const reviewer = schema.mainEntityOfPage.reviewedBy;
      assert.equal(schema.mainEntityOfPage["@type"], "WebPage", `Reviewer must describe the page: ${url.pathname}`);
      if (reviewedGuides.has(url.pathname)) assert.equal(reviewer?.["@type"], "Person", `Missing confirmed engineer credit: ${url.pathname}`);
      if (reviewer) {
        assert(html.includes(`href="${reviewer.url}"`) && html.includes(reviewer.name) && html.includes(reviewer.jobTitle), `Reviewer must match the visible credit: ${url.pathname}`);
      } else {
        assert(!html.includes("Technical review by"), `Do not add an unconfirmed review credit: ${url.pathname}`);
      }
    }
  }
  for (const type of ["Organization", "WebSite"]) assert(schemaTypes.has(type), `Missing ${type} schema: ${url.pathname}`);
  assert(["WebPage", "ContactPage", "CollectionPage"].some(type => schemaTypes.has(type)), `Missing page schema: ${url.pathname}`);
  if (url.pathname.startsWith("/blog/")) assert(schemaTypes.has("BlogPosting"), `Missing article schema: ${url.pathname}`);
  const links = new Set();
  for (const [, href] of html.matchAll(/<a\b[^>]*href="([^"]+)"/g)) {
    const target = new URL(href.replaceAll("&amp;", "&"), url);
    if (target.origin === url.origin) links.add(target.pathname);
  }
  pageLinks.set(url.pathname, links);
  for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
    const targetUrl = new URL(href.replaceAll("&amp;", "&"), url);
    if (targetUrl.origin !== url.origin) continue;
    const { pathname, hash } = targetUrl;
    if (pathname.includes(".")) await readAsset(pathname);
    else {
      assert(urls.some((page) => page.pathname === pathname), `Broken internal link: ${url.pathname} -> ${href}`);
      if (hash) {
        const target = pathname === url.pathname ? html : await readFile(`dist${pathname.replace(/\/$/, "")}/index.html`, "utf8");
        assert(target.includes(`id="${decodeURIComponent(hash.slice(1))}"`), `Missing anchor: ${url.pathname} -> ${href}`);
      }
    }
  }
}

// Follow crawlable anchors from the homepage; global navigation alone is not proof of reachability.
const reachable = new Set(["/"]);
for (const path of reachable) {
  for (const target of pageLinks.get(path) ?? []) if (pageLinks.has(target)) reachable.add(target);
}
for (const { pathname } of urls) assert(reachable.has(pathname), `Page cannot be reached from the homepage: ${pathname}`);

const cicd = await readFile("dist/ci-cd-automation/index.html", "utf8");
assert.equal([...cicd.matchAll(/<details\b/g)].length, 7, "CI/CD FAQs must be in the initial HTML");
assert(cicd.includes("A previous application artifact is only useful"), "Missing FAQ answer in prerendered content");
assert(cicd.includes('href="/contact?focus=cicd"'), "Missing focused CI/CD enquiry link");
const setupSection = cicd.split('id="cicd-setup"')[1]?.split("</section>")[0] ?? "";
for (const detail of ["US$1,500", 'href="/contact?focus=cicd-setup"', 'href="#pipeline-handover"', 'href="#pipeline-pricing"',
  'preload="none"', 'src="/media/lambda-rollback/rollback-walkthrough.mp4"']) {
  assert(setupSection.includes(detail), `Missing pipeline offer detail: ${detail}`);
}
assert(cicd.includes('id="pipeline-handover"') && cicd.includes('id="pipeline-pricing"'), "Missing handover or extra scope");
const { html: contact } = await render("/contact?focus=cicd");
assert.match(contact, /<option[^>]*selected=""[^>]*>Improve deployment speed<\/option>/);

const cicdGuide = await readFile("dist/blog/cicd-best-practices/index.html", "utf8");
const workflow = await readFile("public/downloads/node-ci.yml", "utf8");
const escapeHtml = (text) => text.replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#x27;",
})[character]);
assert(cicdGuide.includes(escapeHtml(workflow)), "The complete CI workflow must be readable in the initial HTML");
assert.equal(await readFile("dist/downloads/node-ci.yml", "utf8"), workflow, "The workflow download must match the displayed code");
assert(cicdGuide.includes('href="/contact?focus=cicd"'), "Missing focused enquiry link in the CI/CD guide");
assert.match(cicdGuide, /<pre[^>]*aria-label="Node.js CI workflow"[^>]*tabindex="0"/);
assert.doesNotMatch(cicdGuide, /illustrative|not a client result|publication boundaries|reviewed by Anrotex/i);

const aws = await readFile("dist/aws-cost-optimization/index.html", "utf8");
assert.equal([...aws.matchAll(/<details\b/g)].length, 7, "AWS FAQs must be in the initial HTML");
assert(aws.includes("Reducing covered usage can release capacity"), "Missing AWS FAQ answer in prerendered content");
assert(aws.includes('href="/contact?focus=aws-audit"'), "Missing focused AWS enquiry link");
assert.match((await render("/contact?focus=aws-audit")).html, /<option[^>]*selected=""[^>]*>AWS Cost Optimization Audit<\/option>/);

const services = await readFile("dist/services/index.html", "utf8");
const about = await readFile("dist/about/index.html", "utf8");
const serviceSchemas = [...services.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
  .map(([, json]) => JSON.parse(json));
const catalog = serviceSchemas.find(schema => schema["@type"] === "OfferCatalog");
const organization = serviceSchemas.find(schema => schema["@type"] === "Organization");
assert(catalog && catalog.itemListElement.length === 3, "Services: publish the three project offers as structured services");
assert.equal(organization.hasOfferCatalog["@id"], catalog["@id"], "The company must identify its project catalog");
for (const offer of catalog.itemListElement) {
  const focus = new URL(offer.url).hash.slice(1);
  const card = services.match(new RegExp(`<article id="${focus}"[^>]*>(.*?)</article>`, "s"))?.[1];
  assert(card, `Missing visible project for structured offer: ${offer.name}`);
  const visiblePrice = card.match(/US\$([\d,]+)/)?.[1]?.replace(/,/g, "");
  assert.equal(offer.price, visiblePrice, `Structured price must match the card: ${offer.name}`);
  assert.equal(offer.priceCurrency, "USD");
  assert.equal(offer.itemOffered["@type"], "Service");
  assert(card.includes(escapeHtml(offer.itemOffered.description)), `Structured scope must match the card: ${offer.name}`);
  assert(services.includes(`id="${new URL(offer.itemOffered.termsOfService).hash.slice(1)}"`), "Offer terms must have a visible destination");
}
assert.equal(organization.areaServed.length, 9, "Keep the nine agreed service markets");
for (const country of organization.areaServed) {
  assert(about.includes(country.name), `Service country must be visible on About: ${country.name}`);
}
const reviewPreview = await readFile("dist/aws-review-preview/index.html", "utf8");
assert(about.includes('id="anuj-dhadge"') && about.includes("Anrotex IT Systems LLP"), "About: keep the company identity and reviewer destination available");
for (const [name, html] of [["About", about], ["AWS review preview", reviewPreview]]) {
  assert.doesNotMatch(html, /illustrative|not a client result|publication boundaries|internal use|keyword target|SEO batch/i);
}
for (const [name, html] of [["About", about], ["Services", services], ["AWS service", aws]]) {
  assert(html.includes('href="/aws-review-preview"'), `${name}: missing AWS review preview link`);
}
assert(reviewPreview.includes('href="/contact?focus=aws-review"') && reviewPreview.includes("US$500"), "Preview: preserve the review offer and focused enquiry");
assert.equal(await readFile("dist/BingSiteAuth.xml", "utf8"), await readFile("public/BingSiteAuth.xml", "utf8"), "Bing verification file must ship unchanged");
const indexNowKey = await readFile("public/indexnow-key.txt", "utf8");
assert.match(indexNowKey.trim(), /^[a-zA-Z0-9-]{8,128}$/, "Invalid IndexNow verification key");
assert.equal(await readFile("dist/indexnow-key.txt", "utf8"), indexNowKey, "IndexNow key must ship unchanged");
assert.deepEqual(JSON.parse(await readFile("dist/release.json", "utf8")), {
  commit: process.env.VERCEL_GIT_COMMIT_SHA ?? "",
  branch: process.env.VERCEL_GIT_COMMIT_REF ?? "",
}, "Production release identity must match the build");
assert(services.includes('id="starting-projects"'), "Missing starting-projects destination");
for (const [slug, cloud] of [["azure-consulting", "azure"], ["google-cloud-consulting", "gcp"]]) {
  const page = await readFile("dist/" + slug + "/index.html", "utf8");
  assert(page.includes('"@type":"Service"') && page.includes('href="/contact?cloud=' + cloud + '"'));
  const review = page.match(/<section id="cost-review"[^>]*>(.*?)<\/section>/s)?.[1];
  const [calculator, ...amounts] = cloud === "azure"
    ? ["/blog/azure-vm-stopped-vs-deallocated#azure-calculator", "44.60", "16.60", "8.60"]
    : ["/blog/cloud-run-minimum-instances-cost#calculator", "1.86", "11.31", "9.45"];
  assert(page.includes('href="#cost-review"') && review?.includes(`href="${calculator}"`), `${slug}: missing cost comparison or calculator`);
  assert(amounts.every(amount => review.includes(`<dd>US$${amount}</dd>`)), `${slug}: check the monthly estimates`);
  const enquiry = `/contact?cloud=${cloud}&focus=cost-review`;
  assert(review.includes(`href="${escapeHtml(enquiry)}"`), `${slug}: missing cost review enquiry`);
  assert.match((await render(enquiry)).html, /<option[^>]*selected=""[^>]*>Reduce cloud costs<\/option>/);
  assert(!page.includes("US$1,500") && !page.includes("US$500"), "Prevent AWS prices on provider pages");
  assert(services.indexOf('href="/' + slug + '"') >= 0 && services.indexOf('href="/' + slug + '"') < services.indexOf('class="project-comparison"'));
}
const azureVM = await readFile("dist/blog/azure-vm-stopped-vs-deallocated/index.html", "utf8");
for (const phrase of ['id="azure-calculator"', 'id="vm-count"', 'download="azure-vm-costs.csv"', "Copy estimate link", "US$44.60", "US$8.60", "US$16.60", "PowerState/deallocated", 'href="/azure-consulting#cost-review"', 'href="/contact?cloud=azure&amp;focus=cost-review"']) {
  assert(azureVM.includes(phrase), "Missing Azure billing detail " + phrase);
}
const comparison = services.match(/<nav class="project-comparison"[^>]*>(.*?)<\/nav>/s)?.[1];
assert(comparison && services.indexOf(comparison) < services.indexOf('<figure'), "Show the project comparison before the illustration");
for (const [focus, projectType, price] of [
  ["aws-review", "AWS Infrastructure Review", "US$500"],
  ["cicd-setup", "CI/CD Pipeline Setup", "US$1,500"],
  ["terraform-foundation", "Terraform AWS Foundation", "US$3,000"],
]) {
  assert(services.includes(`id="${focus}"`) && services.includes(price), `Missing public offer: ${projectType}`);
  const offer = comparison.split(`href="#${focus}"`)[1]?.split("</a>")[0];
  assert(offer?.includes(projectType) && offer.includes(price) && offer.includes("business days"), `Missing comparison link, price or timing: ${projectType}`);
  assert(services.includes(`href="/contact?focus=${focus}"`), `Missing project enquiry: ${projectType}`);
  assert.match((await render(`/contact?focus=${focus}`)).html, new RegExp(`<option[^>]*selected=""[^>]*>${projectType}</option>`));
}
assert.doesNotMatch(services, /illustrative|not a client result|publication boundaries|internal use/i);
const awsGuide = await readFile("dist/blog/reduce-aws-costs/index.html", "utf8");
assert(awsGuide.includes('href="/services#aws-review"'), "Missing worksheet-to-review route");
assert(awsGuide.includes('href="/downloads/aws-cost-review-worksheet.xlsx"'), "Keep the free worksheet available");
assert.doesNotMatch(awsGuide, /illustrative|not a client result|publication boundaries|internal use/i);
const guideIntro = awsGuide.match(/<header\b[^>]*>(.*?)<\/header>/s)?.[1];
assert(guideIntro?.includes('href="/downloads-policy"'), "Show download terms in the guide opening");
const beforeReview = guideIntro.split('href="/aws-cost-optimization"')[0];
for (const [file, source] of [
  ["aws-cost-review-worksheet.xlsx", "aws-guide-worksheet"],
  ["aws-ec2-cost-review-example.xlsx", "aws-guide-worksheet-example"],
]) {
  const link = [...beforeReview.matchAll(/<a\b[^>]*>/g)].find(([tag]) => tag.includes(`href="/downloads/${file}"`))?.[0];
  assert(link?.includes("download=") && link.includes(`data-contact-source="${source}"`), `Missing tracked workbook in guide opening: ${file}`);
}
const buyingGuide = await readFile("dist/blog/fixed-price-aws-cost-audit/index.html", "utf8");
assert(buyingGuide.includes('id="review-fit"') && buyingGuide.includes('id="scope-resources"'), "Missing AWS review scope check");
for (const html of [reviewPreview, buyingGuide, aws]) {
  assert(html.includes('href="/downloads/aws-review-sample.pdf" download='), "Missing AWS review sample download");
}
const sample = await readFile("dist/downloads/aws-review-sample.pdf");
assert(sample.subarray(0, 5).toString() === "%PDF-" && sample.equals(await readFile("public/downloads/aws-review-sample.pdf")), "Missing or changed AWS sample PDF");
const buyerIntro = buyingGuide.match(/<header\b[^>]*>(.*?)<\/header>/s)?.[1]?.split('href="/contact?focus=aws-review"')[0];
for (const detail of ["US$500", "20 agreed resources", "5 business days", 'href="/aws-review-preview"']) {
  assert(buyerIntro?.includes(detail), `Missing detail before the AWS enquiry: ${detail}`);
}
const blog = await readFile("dist/blog/index.html", "utf8");
const clusterService = await readFile("dist/kubernetes-scaling/index.html", "utf8");
for (const [slug, focus, serviceHtml] of [
  ["fixed-price-aws-cost-audit", "aws-review", aws],
  ["cluster-autoscaling-limits-quotas", "kubernetes", clusterService],
  ["scheduled-predictive-kubernetes-autoscaling", "kubernetes", clusterService],
]) {
  const path = `/blog/${slug}`;
  const html = await readFile(`dist${path}/index.html`, "utf8");
  assert(blog.includes(`href="${path}"`) && serviceHtml.includes(`href="${path}"`), `New guide must be discoverable from Insights and its service: ${path}`);
  assert(html.includes(`href="/contact?focus=${focus}"`), `Missing focused enquiry: ${path}`);
  assert.doesNotMatch(html, /illustrative|not a client result|publication boundaries|internal use|keyword target|SEO batch|VendorInsight/i);
  assert(!html.includes('"reviewedBy"'), `New guide has no confirmed personal review credit: ${path}`);
}
const homepage = await readFile("dist/index.html", "utf8");
const cloudRunPath = "/blog/cloud-run-minimum-instances-cost";
const cloudRun = await readFile("dist" + cloudRunPath + "/index.html", "utf8");
for (const detail of ['id="calculator"', 'id="timing"', 'id="run-premium"', "US$9.72", "US$9.45", "US$11.31", "US$1.86",
  'href="/contact?cloud=gcp&amp;focus=cost-review"', 'href="/google-cloud-consulting"']) {
  assert(cloudRun.includes(detail), "Missing Cloud Run detail " + detail);
}
for (const page of [homepage, blog, await readFile("dist/google-cloud-consulting/index.html", "utf8")]) {
  assert(page.includes('href="' + cloudRunPath + '#calculator"'), "Missing Cloud Run calculator link");
}
const portfolio = await readFile("dist/portfolio/cloud-operations/index.html", "utf8");
const lambdaGuide = await readFile("dist/blog/aws-lambda-rollback-github-actions/index.html", "utf8");
for (const [name, html] of [["Homepage", homepage], ["Services", services], ["CI/CD", cicd]]) {
  assert(html.includes('href="/portfolio/cloud-operations"'), `${name}: missing engineering project link`);
}
for (const focus of ["aws-review", "cicd-setup", "terraform-foundation"]) {
  const destination = focus === "terraform-foundation" ? "/terraform-aws" : `/services#${focus}`;
  assert(homepage.includes(`href="${destination}"`), `Homepage: missing starting project ${focus}`);
}
const agency = await readFile("dist/solutions/index.html", "utf8");
const terraform = await readFile("dist/terraform-aws/index.html", "utf8");
for (const [page, focus] of [[aws, "aws-review"], [terraform, "terraform-foundation"]]) {
  const expected = catalog.itemListElement.find(item => item.url.endsWith("#" + focus));
  const offer = [...page.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)]
    .map(([, json]) => JSON.parse(json)).find(schema => schema["@type"] === "Offer");
  assert.deepEqual(offer, { "@context": "https://schema.org", ...expected }, `${focus}: offer differs from Services`);
  assert(page.includes(escapeHtml(offer.itemOffered.description)), `${focus}: show the scope beside the price`);
  assert(page.includes(`href="/contact?focus=${focus}"`), `${focus}: missing enquiry`);
}
assert(aws.includes('href="/aws-review-preview#cost-finding"') && aws.includes('href="#choose-aws-review"'));
const importEnquiry = "/contact?cloud=aws&focus=terraform";
assert(terraform.includes('href="#terraform-import"') && terraform.includes(`href="${escapeHtml(importEnquiry)}"`));
assert.match((await render(importEnquiry)).html, /<option[^>]*selected=""[^>]*>Terraform infrastructure<\/option>/);
const ecsGuide = await readFile("dist/blog/ecs-fargate-task-keeps-stopping/index.html", "utf8");
assert.match(ecsGuide, /<title[^>]*>[^<]*Essential container in task exited/, "Keep the exact error in the ECS title");
assert(ecsGuide.indexOf('id="other-causes"') > 0 && ecsGuide.indexOf('id="other-causes"') < ecsGuide.indexOf('id="try-the-failure"'), "Show the ECS lookup before the startup exercise");
for (const code of [0, 1, 137]) assert(ecsGuide.includes(`Exit code ${code}<`), `Missing ECS exit code ${code}`);
const oidcGuide = await readFile("dist/blog/github-actions-aws-oidc-trust-policy/index.html", "utf8");
for (const target of ["role-denied", "credentials-not-loaded", "service-denied", "environment-change"]) {
  assert(oidcGuide.includes(`href="#${target}"`) && oidcGuide.includes(`id="${target}"`), `Missing OIDC error link: ${target}`);
}
const replayGuide = await readFile("dist/blog/scheduled-predictive-kubernetes-autoscaling/index.html", "utf8");
assert(replayGuide.includes('id="scaling-comparison"') && replayGuide.includes('href="/kubernetes-scaling#review-scope"'), "Connect the comparison to the cluster review");
assert(replayGuide.replaceAll("<!-- -->", "").includes("Scheduled scaling missed 12,960 of 187,200 requests"), "Prerender the tested early peak");
for (const html of [cicd, replayGuide, ecsGuide, oidcGuide, blog]) {
  assert.doesNotMatch(html, /\u2014|&mdash;|internal use|SEO batch|keyword target|not a client result/i);
}
const networkGuide = await readFile("dist/blog/ecs-fargate-nat-gateway-vpc-endpoints/index.html", "utf8");
for (const source of ["fargate_network_costs.py", "fargate-endpoints/main.tf", "fargate-endpoints/endpoints.tftest.hcl"]) {
  assert(networkGuide.includes(escapeHtml(await readFile(`src/content/examples/${source}`, "utf8"))), `Networking guide must display the exact tested example: ${source}`);
}
for (const html of [blog, terraform, awsGuide, ecsGuide]) {
  assert.match(html, /href="\/blog\/ecs-fargate-nat-gateway-vpc-endpoints(?:#cost-calculator)?"/, "Networking guide must be discoverable from Insights, AWS costs, ECS and Terraform");
}
for (const html of [homepage, terraform, awsGuide, await readFile("dist/aws-cost-optimization/index.html", "utf8")]) {
  assert(html.includes('href="/blog/ecs-fargate-nat-gateway-vpc-endpoints#cost-calculator"'), "Calculator links must lead directly to the estimate");
}
const ec2Guide = await readFile("dist/blog/stopped-ec2-instance-charges/index.html", "utf8");
for (const marker of ['id="ec2-calculator"', 'id="ec2-volumeGb"', 'id="ec2-snapshots"', 'id="ec2-addresses"', 'id="ec2-days"', "US$19.60", "PublicIPv4:IdleAddress", "EBS:SnapshotUsage", "EBS:VolumeUsage.gp3"]) {
  assert(ec2Guide.includes(marker), "Missing stopped EC2 calculator detail " + marker);
}
assert(networkGuide.includes("NAT Gateway vs VPC Endpoints Cost Calculator") && networkGuide.indexOf('id="cost-calculator"') < networkGuide.indexOf('id="map-connections"'));
assert(networkGuide.includes("Copy estimate link") && networkGuide.includes('download="fargate-network-costs.csv"'));
assert(aws.includes("AWS cost optimization and infrastructure reviews") && aws.includes("Account-wide AWS cost audit"));
assert(clusterService.includes("Kubernetes consulting and autoscaling services") && clusterService.includes('id="scaling-delay"'));
for (const [source, destination] of [
  [networkGuide, "/aws-cost-optimization#aws-review"], [awsGuide, "/aws-cost-optimization#aws-review"],
  [awsGuide, "/contact?focus=aws-review"], [lambdaGuide, "/ci-cd-automation#cicd-setup"],
  [replayGuide, "/kubernetes-scaling#scaling-delay"], [cloudRun, "/google-cloud-consulting#cost-review"],
  [azureVM, "/azure-consulting#cost-review"], [aws, "/blog/stopped-ec2-instance-charges#ec2-calculator"],
]) {
  assert(source.includes('href="' + destination + '"'), "Missing contextual link to " + destination);
  const [path, anchor] = destination.split("#");
  if (anchor) assert((await readFile("dist" + path + "/index.html", "utf8")).includes('id="' + anchor + '"'), "Missing anchor at " + destination);
}
assert(networkGuide.includes('id="cost-calculator"'), "Calculator links need a matching destination");
assert(networkGuide.includes('href="/contact?focus=aws-review"') && networkGuide.includes('href="/aws-review-preview"'), "Networking guide must lead to the review and preview");
assert.equal([...networkGuide.matchAll(/<figure\b/g)].length, 2, "Networking guide must include both connection diagrams");
assert.doesNotMatch(networkGuide, /illustrative|not a client result|publication boundaries|internal use|keyword target|SEO batch/i);
const ecsExample = await readFile("src/content/examples/ecs_startup.py", "utf8");
assert(ecsGuide.includes(escapeHtml(ecsExample)), "The ECS guide must display the complete tested startup example");
assert(ecsGuide.includes('href="/contact?focus=devops"'), "ECS troubleshooting must lead to the scoped DevOps enquiry");
assert.doesNotMatch(ecsGuide, /illustrative|not a client result|publication boundaries|internal use|keyword target|SEO batch/i);
for (const html of [blog, terraform, await readFile("dist/devops-consulting/index.html", "utf8")]) {
  assert(html.includes('href="/blog/ecs-fargate-task-keeps-stopping"'), "The ECS guide must be discoverable from Insights and related services");
}
for (const [name, html, focus] of [["Agency", agency, "agency"], ["Terraform", terraform, "terraform-foundation"]]) {
  assert(html.includes(`href="/contact?focus=${focus}"`), `${name}: missing focused enquiry`);
  assert(html.includes('href="/portfolio/cloud-operations"'), `${name}: missing engineering evidence`);
  assert.doesNotMatch(html, /illustrative|not a client result|publication boundaries|internal use|keyword target|SEO batch/i);
}
for (const [name, html] of [["Homepage", homepage], ["Services", services]]) {
  assert(html.includes('href="/solutions"') && html.includes('href="/terraform-aws"'), `${name}: new services must be discoverable`);
}
assert.match((await render("/contact?focus=agency")).html, /<option[^>]*selected=""[^>]*>Agency cloud delivery<\/option>/);
assert(terraform.includes("US$3,000") && terraform.includes("ECS Fargate"), "Terraform: preserve the agreed offer");
assert.equal([...terraform.matchAll(/<details\b/g)].length, 7, "Terraform answers must be in initial HTML");
for (const [name, html] of [["Portfolio", portfolio], ["Insights", blog], ["CI/CD guide", cicdGuide], ["CI/CD service", cicd]]) {
  assert.match(html, /href="\/blog\/aws-lambda-rollback-github-actions(?:#[^"]+)?"/, `${name}: missing Lambda walkthrough`);
}
for (const [name, html] of [["Portfolio", portfolio], ["Lambda guide", lambdaGuide]]) {
  assert(html.includes('href="/contact?focus=cicd-setup"'), `${name}: missing focused enquiry`);
  assert.doesNotMatch(html, /utm_source=anrotex|illustrative|not a client result|publication boundaries|internal use/i);
}
const releaseSource = await readFile("public/downloads/lambda-rollback/release.py", "utf8");
const releaseFunction = releaseSource.slice(releaseSource.indexOf("def release("), releaseSource.indexOf('\n\ndef main('));
assert(releaseFunction.length > 1000 && lambdaGuide.includes(escapeHtml(releaseFunction)), "Display the complete downloadable release function in initial HTML");
assert(lambdaGuide.includes('href="/downloads/lambda-rollback-tests.zip"'), "Missing reproducible test download");
for (const [name, html] of [["AWS", awsGuide], ["CI/CD", cicdGuide], ["Lambda", lambdaGuide]]) {
  assert(html.includes("download terms and safe-use guidance"), `${name}: explain safe use beside downloads`);
}
const downloadPolicy = await readFile("dist/downloads-policy/index.html", "utf8");
const fingerprints = (await readFile("dist/downloads/SHA256SUMS.txt", "utf8")).trim().split("\n");
const fingerprintFiles = new Set();
for (const line of fingerprints) {
  assert.match(line, /^[a-f0-9]{64} {2}[\w./-]+$/, "Invalid download fingerprint entry");
  const [hash, file] = line.split("  ");
  assert(!file.startsWith("/") && !file.split("/").includes("..") && !fingerprintFiles.has(file), "Invalid or duplicate download path");
  fingerprintFiles.add(file);
  const actual = createHash("sha256").update(await readFile(`dist/downloads/${file}`)).digest("hex");
  assert.equal(hash, actual, `Stale download fingerprint: ${file}`);
  assert(downloadPolicy.includes(hash) && downloadPolicy.includes(`href="/downloads/${file}"`), `Fingerprint not visible: ${file}`);
}
for (const file of ["aws-cost-review-worksheet.xlsx", "cicd-release-checklist.txt", "node-ci.yml", "lambda-rollback-tests.zip", "DOWNLOAD-TERMS.txt", "lambda-rollback/TERMS.txt", "lambda-rollback/README.txt", "lambda-rollback/release.py", "lambda-rollback/smoke.py", "lambda-rollback/test_release.py"]) {
  assert(fingerprintFiles.has(file), `Missing download fingerprint: ${file}`);
}
for (const [name, html] of [["Services", services], ["AWS service", aws], ["Insights", blog]]) {
  assert(html.includes('href="/blog/reduce-aws-costs#why-bill-increased"'), `${name}: missing route to the AWS bill checks`);
}

const notFound = await readFile("dist/404.html", "utf8");
for (const [route, focus, projectType] of [
  ["devops-consulting", "devops", "DevOps consulting"],
  ["kubernetes-scaling", "kubernetes", "Scale Kubernetes reliably"],
]) {
  const html = await readFile(`dist/${route}/index.html`, "utf8");
  const faqs = [...html.matchAll(/<details\b[^>]*>(.*?)<\/details>/gs)];
  assert.equal(faqs.length, 5, `${route}: FAQs must be in the initial HTML`);
  for (const [, faq] of faqs) assert.match(faq, /<summary[^>]*>.+?<\/summary><p[^>]*>.+?<\/p>/s);
  assert(html.includes(`href="/contact?focus=${focus}"`), `${route}: missing focused enquiry link`);
  assert.match((await render(`/contact?focus=${focus}`)).html, new RegExp(`<option[^>]*selected=""[^>]*>${projectType}</option>`));
}
for (const focus of ["unknown", "constructor", "__proto__"]) {
  assert.match((await render(`/contact?focus=${focus}`)).html, /<option value="" disabled="" selected=""/);
}

assert.match(notFound, /<h1\b[^>]*>404<\/h1>/);
assert.match(notFound, /name="robots" content="noindex, nofollow"/);
const { rewrites, redirects, trailingSlash } = JSON.parse(await readFile("vercel.json", "utf8"));
assert.equal(trailingSlash, false, "Redirect trailing slashes to the established canonical URLs");
assert(redirects.some(rule => rule.source === "/:path*/index.html" && rule.destination === "/:path*" && rule.permanent), "Redirect directory index aliases without changing page slugs");
assert(redirects.some(rule => rule.has?.some(condition => condition.type === "host" && condition.value === "anrotex.com") && rule.destination === "https://www.anrotex.com/:path*" && rule.permanent), "Keep the HTTPS www host redirect");
assert(redirects.some((rule) => rule.source === "/portfolio/cloud-operations/index.html" && rule.destination === "/portfolio/cloud-operations" && rule.permanent), "Preserve the legacy project URL with a permanent redirect");
const publicPaths = new Set([...urls.map((url) => url.pathname), "/robots.txt", "/sitemap.xml"]);
for (const { pathname } of urls) {
  if (pathname !== "/") assert(rewrites.some(rule => rule.source === pathname && rule.destination === `${pathname}/index.html`), `Missing Vercel page rewrite: ${pathname}`);
}
for (const rewrite of rewrites) {
  assert(publicPaths.has(rewrite.source), `Unexpected route or catch-all: ${rewrite.source}`);
  await readFile(`dist${rewrite.destination}`);
}

const env = {
  ASSETS: {
    async fetch(request) {
      const pathname = new URL(request.url).pathname;
      try {
        return new Response(await readFile(`dist${pathname === "/" ? "/index.html" : pathname}`));
      } catch (error) {
        if (!["ENOENT", "EISDIR", "ENOTDIR"].includes(error.code)) throw error;
        return new Response("Not found", { status: 404 });
      }
    },
  },
};
const legacy = await worker.fetch(new Request("https://www.anrotex.com/portfolio/cloud-operations/index.html?utm_source=linkedin"), env);
assert.equal(legacy.status, 308);
assert.equal(legacy.headers.get("location"), "https://www.anrotex.com/portfolio/cloud-operations?utm_source=linkedin");
for (const { pathname } of urls) {
  for (const alias of [`${pathname === "/" ? "" : pathname}/index.html`, ...(pathname === "/" ? [] : [`${pathname}/`])]) {
    const response = await worker.fetch(new Request(`http://anrotex.com${alias}?utm_source=linkedin&focus=aws-review`), env);
    assert.equal(response.status, 308, `Missing permanent redirect: ${alias}`);
    assert.equal(response.headers.get("location"), `https://www.anrotex.com${pathname}?utm_source=linkedin&focus=aws-review`, `Redirect must preserve campaign and enquiry parameters: ${alias}`);
  }
}
for (const pathname of ["/solutions", "/terraform-aws", "/blog/cicd-best-practices", "/blog/aws-lambda-rollback-github-actions", "/portfolio/cloud-operations", "/privacy-policy", "/terms-of-use", "/downloads-policy", "/does-not-exist", "/missing.js"]) {
  const response = await worker.fetch(new Request(`https://www.anrotex.com${pathname}`, {
    headers: { accept: pathname.endsWith(".js") ? "*/*" : "text/html" },
  }), env);
  assert.equal(response.status, publicPaths.has(pathname) ? 200 : 404);
  if (pathname === "/does-not-exist") assert.equal(await response.text(), notFound);
}
console.log(`Verified ${urls.length} prerendered pages, hosting routes, and missing-page responses.`);
