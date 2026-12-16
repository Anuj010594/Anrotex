export const PROJECT_TYPES = [
  "AWS Infrastructure Review",
  "CI/CD Pipeline Setup",
  "Terraform AWS Foundation",
  "AWS application migration",
  "Agency cloud delivery",
  "DevOps consulting",
  "AWS Cost Optimization Audit",
  "Reduce cloud costs",
  "Improve deployment speed",
  "Scale Kubernetes reliably",
  "Improve observability",
  "Modernize infrastructure",
  "Cloud migration",
  "Terraform infrastructure",
  "Something else",
] as const;

export const PROJECT_FOCUS = new Map<string, (typeof PROJECT_TYPES)[number]>([
  ["aws-review", "AWS Infrastructure Review"],
  ["cicd-setup", "CI/CD Pipeline Setup"],
  ["terraform-foundation", "Terraform AWS Foundation"],
  ["aws-migration", "AWS application migration"],
  ["aws-audit", "AWS Cost Optimization Audit"],
  ["aws-cost", "Reduce cloud costs"],
  ["cicd", "Improve deployment speed"],
  ["devops", "DevOps consulting"],
  ["cost-review", "Reduce cloud costs"],
  ["migration", "Cloud migration"],
  ["terraform", "Terraform infrastructure"],
  ["agency", "Agency cloud delivery"],
  ["kubernetes", "Scale Kubernetes reliably"],
]);

export const CLOUDS = ["aws", "azure", "gcp", "multiple", "unsure"] as const;
export type Cloud = typeof CLOUDS[number];
export const cloudNames: Record<Cloud, string> = {
  aws: "AWS", azure: "Microsoft Azure", gcp: "Google Cloud", multiple: "Multiple clouds", unsure: "Not sure yet",
};
export function cloudValue(value: unknown) {
  return CLOUDS.find(key => key === value);
}
export function awsOnly(project: string) {
  return project.includes("AWS") || project === "CI/CD Pipeline Setup";
}
export function enquirySelection(params: URLSearchParams) {
  const focus = params.get("focus") ?? "";
  const project = PROJECT_FOCUS.get(focus) ?? "";
  const cloud: Cloud | "" = cloudValue(params.get("cloud")) ?? (awsOnly(project) || focus === "aws-cost" ? "aws" : "");
  return { cloud, project: cloud && cloud !== "aws" && awsOnly(project) ? "" : project };
}
