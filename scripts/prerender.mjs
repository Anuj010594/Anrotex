import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const routes = [
  ["/", "Index"],
  ["/services", "ServicesPage"],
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
  ["/blog/fixed-price-aws-cost-audit", "blog/FixedPriceAWSCostAudit"],
  ["/blog/cluster-autoscaling-limits-quotas", "blog/ClusterAutoscalingLimits"],
  ["/blog/scheduled-predictive-kubernetes-autoscaling", "blog/ScheduledPredictiveAutoscaling"],
  ["/blog/reduce-aws-costs", "blog/AwsCostReductionBlog"],
  ["/blog/cicd-best-practices", "blog/CICDBestPractices"],
  ["/blog/kubernetes-scaling-best-practices", "blog/KubernetesScalingBestPractices"],
];

const projectRoot = process.cwd();
const distDirectory = path.join(projectRoot, "dist");
const template = await readFile(path.join(distDirectory, "index.html"), "utf8");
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
    .filter(file => !template.includes(`href="/${file}"`))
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
