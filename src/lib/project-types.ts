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
  ["agency", "Agency cloud delivery"],
  ["kubernetes", "Scale Kubernetes reliably"],
]);
