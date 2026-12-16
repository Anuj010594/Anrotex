import { ArrowUpRightIcon } from "@phosphor-icons/react";
import TrackedLink from "./TrackedLink";
import { STARTING_PROJECTS } from "@/lib/starting-projects";

const aliases = new Map([
  ["AWS Cost Optimization Audit", "AWS Infrastructure Review"],
  ["Reduce cloud costs", "AWS Infrastructure Review"],
  ["Improve deployment speed", "CI/CD Pipeline Setup"],
]);

export default function EnquiryProof({ projectType, standalone, cloud }: { projectType: string; standalone: boolean; cloud: string }) {
  const selected = aliases.get(projectType) ?? projectType;
  const project = STARTING_PROJECTS.find(project => project.name === selected);
  const evidence = cloud === "azure" ? {
    title: "Check a stopped Azure VM bill.",
    description: "See when compute charges stop and what you still pay for storage and networking.",
    path: "/blog/azure-vm-stopped-vs-deallocated", label: "Read the Azure example",
  } : cloud === "gcp" ? {
    title: "How would you recover a failed release?",
    description: "See how an error check can send traffic back to a working Cloud Run revision.",
    path: "/google-cloud-consulting", label: "Explore the Google Cloud example",
  } : cloud === "multiple" || cloud === "unsure" ? {
    title: "Compare the options.",
    description: "Explore the cloud platforms we support and what to expect from a project.",
    path: "/services", label: "Explore our services",
  } : project?.evidence ?? (projectType === "Scale Kubernetes reliably" ? {
    title: "See the checks behind a scaling change.",
    description: "Our Kubernetes guide works through scheduled scaling, capacity limits and checks before changing a workload.",
    label: "Read the scaling example",
    path: "/blog/scheduled-predictive-kubernetes-autoscaling",
  } : {
    title: "Explore our engineering work.",
    description: "Our Cloud Operations project connects AWS infrastructure, Terraform and release recovery. Explore the architecture and tests.",
    label: "Explore the Cloud Operations project",
    path: "/portfolio/cloud-operations",
  });
  const Heading = standalone ? "h2" : "h3";
  return <aside className="enquiry-proof">
    <Heading>{evidence.title}</Heading>
    <p>{evidence.description}</p>
    <TrackedLink to={evidence.path} target="_blank" rel="noopener noreferrer" eventName="Article Click" eventSource={`enquiry-example:${project?.focus ?? "engineering"}`}>
      {evidence.label}<ArrowUpRightIcon size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span>
    </TrackedLink>
  </aside>;
}
