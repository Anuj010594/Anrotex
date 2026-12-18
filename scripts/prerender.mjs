import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const routes = [
  ["/", "Index"],
  ["/services", "ServicesPage"],
  ["/azure-consulting", "AzureConsulting"],
  ["/google-cloud-consulting", "GoogleCloudConsulting"],
  ["/blog/cloud-run-minimum-instances-cost", "blog/CloudRunMinimumInstances"],
  ["/blog/azure-vm-stopped-vs-deallocated", "blog/AzureVMCharges"],
  ["/about", "About"],
  ["/aws-review-preview", "AWSReviewPreview"],
  ["/privacy-policy", "PrivacyPolicy"],
  ["/terms-of-use", "WebsiteTerms"],
  ["/downloads-policy", "DownloadPolicy"],
  ["/portfolio/cloud-operations", "CloudOperations"],
  ["/blog/aws-lambda-rollback-github-actions", "blog/LambdaDeploymentRollback"],
  ["/solutions", "SolutionsPage"],
  ["/case-studies", "CaseStudiesPage"],
  ["/case-studies/fintech-aws-cost-reduction", "case-studies/FintechAwsCostReduction"],
  ["/contact", "ContactPage"],
  ["/aws-cost-optimization", "AWSCostOptimization"],
  ["/kubernetes-scaling", "KubernetesScaling"],
  ["/ci-cd-automation", "CICDAutomation"],
  ["/devops-consulting", "DevOpsConsulting"],
  ["/terraform-aws", "TerraformAWS"],
  ["/blog", "Blog"],
  ["/blog/ecs-fargate-task-keeps-stopping", "blog/ECSFargateTaskStopping"],
  ["/blog/ecs-fargate-nat-gateway-vpc-endpoints", "blog/FargateNATGateway"],
  ["/blog/github-actions-aws-oidc-trust-policy", "blog/GitHubActionsAWSOIDC"],
  ["/blog/terraform-aws-console-changes", "blog/TerraformAWSDrift"],
  ["/blog/stopped-ec2-instance-charges", "blog/StoppedEC2Costs"],
  ["/blog/fixed-price-aws-cost-audit", "blog/FixedPriceAWSCostAudit"],
  ["/blog/cluster-autoscaling-limits-quotas", "blog/ClusterAutoscalingLimits"],
  ["/blog/scheduled-predictive-kubernetes-autoscaling", "blog/ScheduledPredictiveAutoscaling"],
  ["/blog/reduce-aws-costs", "blog/AwsCostReductionBlog"],
  ["/blog/cicd-best-practices", "blog/CICDBestPractices"],
  ["/blog/kubernetes-scaling-best-practices", "blog/KubernetesScalingBestPractices"],
];

const projectRoot = process.cwd();
const distDirectory = path.join(projectRoot, "dist");
let template = await readFile(path.join(distDirectory, "index.html"), "utf8");
const embeddedAssets = new Map();
for (const [file, type] of [
  ["/fonts/geist-latin.woff2", "font/woff2"],
  ["/images/studio/sculpture-paper.webp", "image/webp"],
]) {
  const bytes = await readFile(path.join(distDirectory, file.slice(1)));
  embeddedAssets.set(file, `data:${type};base64,${bytes.toString("base64")}`);
  template = template.replace(/<link\b[^>]*>/g, tag => tag.includes(`href="${file}"`) ? "" : tag);
}
// Preserve the original asset bytes while removing first-paint network round trips.
for (const [tag, href] of template.matchAll(/<link rel="stylesheet" crossorigin href="([^"]+)"[^>]*>/g)) {
  let css = await readFile(path.join(distDirectory, href.slice(1)), "utf8");
  for (const [file, data] of embeddedAssets) {
    if (file.endsWith(".webp")) {
      css = `:root{--anrotex-paper:url(${data})}` + css.replaceAll(`url(${file})`, "var(--anrotex-paper)");
    } else css = css.replaceAll(file, data);
  }
  template = template.replace(tag, () => `<style data-stylesheet="${href}">${css}</style>`);
}
const serverEntry = pathToFileURL(
  path.join(projectRoot, "dist-ssr", "entry-server.js"),
).href;
const { render } = await import(serverEntry);

const manifest = JSON.parse(await readFile(path.join(distDirectory, ".vite/manifest.json"), "utf8"));

for (const [route, page] of [...routes, ["/404", "NotFound"]]) {
  const chunks = new Set();
  function collect(key) {
    if (chunks.has(key)) return;
    chunks.add(key);
    for (const dependency of manifest[key].imports ?? []) collect(dependency);
  }
  collect(`src/pages/${page}.tsx`);
  const preloads = [...chunks]
    .filter((key) => !manifest[key].isEntry)
    .map((key) => `<link rel="modulepreload" crossorigin href="/${manifest[key].file}" />`)
    .join("\n    ");
  const styles = [...new Set([...chunks].flatMap(key => manifest[key].css ?? []))]
    .filter(file => !template.includes(`href="/${file}"`) && !template.includes(`data-stylesheet="/${file}"`))
    .map(file => `<link rel="stylesheet" crossorigin href="/${file}" />`)
    .join("\n    ");
  const { html, head } = await render(route);
  const document = template
    .replace("<!--seo-head-->", () => head)
    // Discover the render-blocking stylesheet before prefetching route modules.
    .replace("</head>", () => `    ${styles}\n    ${preloads}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
  const outputFile = route === "/404"
    ? path.join(distDirectory, "404.html")
    : path.join(distDirectory, route.slice(1), "index.html");

  await mkdir(path.dirname(outputFile), { recursive: true });
  await writeFile(outputFile, document);
}

console.log(`Prerendered ${routes.length} SEO-ready routes and a 404 page.`);

await writeFile(path.join(distDirectory, "release.json"), JSON.stringify({
  commit: process.env.VERCEL_GIT_COMMIT_SHA ?? "",
  branch: process.env.VERCEL_GIT_COMMIT_REF ?? "",
}));
