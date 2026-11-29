import { ArrowUpRightIcon } from "@phosphor-icons/react";
import TrackedLink from "@/components/TrackedLink";

const cases = [
  {
    tag: "FinTech · AWS & Kubernetes",
    title: "A Series B payments platform cut cloud costs without slowing growth.",
    metric: "42%",
    metricLabel: "lower cloud spend",
    supporting: ["3× faster releases", "Terraform-managed"],
    details:
      "We re-architected the platform around containerized services, improved autoscaling, tuned RDS and caching, and introduced Terraform plus safer blue-green delivery.",
    href: "/case-studies/fintech-aws-cost-reduction",
  },
  {
    tag: "SaaS · Platform migration",
    title: "A zero-downtime Kubernetes migration serving 2M+ daily users.",
    metric: "0",
    metricLabel: "migration downtime",
    supporting: ["2M+ daily users", "<200ms p99 latency"],
    details:
      "Rolling deployments, canary releases, workload right-sizing, and end-to-end observability created a safer path from monolith to Kubernetes.",
    href: "",
  },
  {
    tag: "Healthcare · Security",
    title: "A healthcare platform became audit-ready on AWS.",
    metric: "100%",
    metricLabel: "centralized audit trail",
    supporting: ["HIPAA aligned", "SOC 2 ready"],
    details:
      "We strengthened network isolation, encryption, least-privilege access, centralized logging, and automated compliance checks across the delivery workflow.",
    href: "",
  },
];

export default function CaseStudies() {
  const featured=cases[0];
  return <section id="cases" className="case-section"><div className="site-container">
    <div className="section-heading" data-reveal><div><p className="section-kicker">Selected outcomes</p><h2 className="heading-2">The work has to<br />make a difference.</h2></div><p className="body-3">Cost, release speed and reliability. The measures that matter after the handover.</p></div>
    <article className="featured-case" data-reveal>
      <div className="case-stat"><span className="caption-2">Payments platform / AWS &amp; Kubernetes</span><strong>{featured.metric}</strong><p className="title-2">{featured.metricLabel}</p></div>
      <div className="case-copy"><h3 className="heading-4">{featured.title}</h3><p className="body-3">{featured.details}</p><div className="case-support caption-1">{featured.supporting.map(item=><span key={item}>{item}</span>)}</div><TrackedLink to={featured.href} eventName="Case Study Click" eventSource="case-studies-grid" className="text-link button-sm">Read the case study <ArrowUpRightIcon size={20} aria-hidden="true" /></TrackedLink></div>
    </article>
    <div className="case-secondary">{cases.slice(1).map(item=><article key={item.title} data-reveal><span className="secondary-stat">{item.metric}</span><div><h3 className="title-2">{item.title}</h3><p className="body-6">{item.details}</p></div></article>)}</div>
  </div></section>;
}
