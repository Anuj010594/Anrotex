import { ArrowUpRightIcon, ArrowRightIcon } from "@phosphor-icons/react";
import TrackedLink from "./TrackedLink";

const articles = [
  { topic: "Google Cloud costs", title: "What does one warm Cloud Run instance cost?", description: "Compare the cost of keeping one instance ready with letting it scale to zero.", href: "/blog/cloud-run-minimum-instances-cost#calculator", type: "cloud-run" },
  { topic: "Azure costs", title: "Why is a stopped Azure VM still costing money?", description: "Compare two ways to stop a VM and see what changes on the next bill.", href: "/blog/azure-vm-stopped-vs-deallocated", type: "azure" },
  { topic: "AWS networking", title: "What will your Fargate network cost?", description: "Use the calculator to compare NAT gateways, VPC endpoints and a design that keeps both.", href: "/blog/ecs-fargate-nat-gateway-vpc-endpoints#cost-calculator", type: "network" },
  { topic: "Release engineering", title: "A plan for when a Lambda release fails.", description: "Follow the release code, recovery checks and tests you can run yourself.", href: "/blog/aws-lambda-rollback-github-actions", type: "release" },
  { topic: "Cloud costs", title: "Find what changed in your AWS bill.", description: "A practical checklist and worksheet to turn the bill into an action plan.", href: "/blog/reduce-aws-costs", type: "cost" },
];

export default function LatestInsights() {
  return (
    <section className="insights-section" aria-labelledby="insights-title">
      <div className="site-container">
        <div className="insights-heading" data-reveal><div><p className="section-kicker">From the engineers</p><h2 id="insights-title">Knowledge you<br />can put to work.</h2></div><TrackedLink to="/blog" eventName="Article Click" eventSource="homepage-insights-all" className="underlined-link">All engineering guides <ArrowUpRightIcon size={20} aria-hidden="true" /></TrackedLink></div>
        <div className="insights-list">{articles.map(article => (
          <TrackedLink key={article.href} to={article.href} eventName="Article Click" eventSource="homepage-insight" className="insight-preview" data-reveal>
            <div className="insight-preview-copy"><p>{article.topic}</p><h3>{article.title}</h3><p>{article.description}</p><span>{article.type === "network" || article.type === "cloud-run" ? "Use the calculator" : "Read the guide"} <ArrowRightIcon size={18} aria-hidden="true" /></span></div>
          </TrackedLink>
        ))}</div>
      </div>
    </section>
  );
}
