import {
  Activity,
  ArrowUpRight,
  Blocks,
  Boxes,
  CloudCog,
  GitBranch,
  ShieldCheck,
} from "lucide-react";
import TrackedLink from "./TrackedLink";

const services = [
  {
    icon: CloudCog,
    title: "Cloud cost optimization",
    description:
      "Find waste, right-size workloads, and put practical controls around AWS spend without trading away performance.",
    link: "/aws-cost-optimization",
    linkText: "Explore cost optimization",
  },
  {
    icon: GitBranch,
    title: "CI/CD & platform engineering",
    description:
      "Turn slow, fragile releases into automated delivery pipelines your team can trust.",
    link: "/ci-cd-automation",
    linkText: "Explore CI/CD automation",
  },
  {
    icon: Boxes,
    title: "Kubernetes reliability",
    description:
      "Build production-grade clusters with resilient scaling, safer releases, and clear operational ownership.",
    link: "/kubernetes-scaling",
    linkText: "Explore Kubernetes scaling",
  },
  {
    icon: Activity,
    title: "Observability & incident readiness",
    description:
      "Make failures visible sooner with useful telemetry, actionable alerts, and response playbooks.",
    link: "/devops-consulting",
    linkText: "Explore DevOps consulting",
  },
  {
    icon: Blocks,
    title: "Infrastructure as Code",
    description:
      "Set up AWS environments with Terraform, clear access controls, tested configuration and a handover your team can use.",
    link: "/terraform-aws",
    linkText: "Explore Terraform AWS setup",
  },
  {
    icon: ShieldCheck,
    title: "Secure cloud architecture",
    description:
      "Strengthen access, secrets, network boundaries, and auditability across your delivery lifecycle.",
    link: "/devops-consulting",
    linkText: "Discuss your architecture",
  },
];

const Services = () => (
  <section id="services" className="services-section">
    <div className="site-container">
      <div className="section-heading">
        <div><p className="section-kicker">01 / Engineering services</p><h2>The infrastructure behind<br />your next stage.</h2></div>
        <p>From a single release pipeline to the cloud it runs on. Bring us the part your team needs help delivering.</p>
      </div>
      <div className="service-list">
        {services.map((service, index) => <TrackedLink key={service.title} to={service.link} eventName="Service Click" eventSource={`services-card:${service.title}`} className="service-row">
          <span className="service-index">0{index+1}</span>
          <service.icon size={26} strokeWidth={1.4} aria-hidden="true" />
          <h3>{service.title}</h3>
          <p>{service.description}</p>
          <span className="service-arrow"><ArrowUpRight size={23} aria-hidden="true" /></span>
        </TrackedLink>)}
      </div>
      <TrackedLink to="/services" eventSource="services-intro" className="text-link">Compare services and starting points <ArrowUpRight size={17} aria-hidden="true" /></TrackedLink>
    </div>
  </section>
);
export default Services;
