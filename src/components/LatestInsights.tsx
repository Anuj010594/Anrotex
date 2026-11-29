import { ArrowUpRightIcon, ArrowRightIcon } from "@phosphor-icons/react";
import TrackedLink from "./TrackedLink";

const articles = [
  { topic: "AWS networking", title: "Does your Fargate app need a NAT gateway?", description: "Compare the costs and trace the connections before changing your network.", href: "/blog/ecs-fargate-nat-gateway-vpc-endpoints", type: "network" },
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
            <div className={`insight-art insight-art-${article.type}`} aria-hidden="true">
              {article.type === 'network' ? <div className="network-art"><i/><i/><i/><i/><b/><b/></div> : article.type === 'release' ? <div className="branch-art"><i/><i/><i/><b/><b/></div> : <div className="cost-art"><i/><i/><i/><i/><i/></div>}
              <span className="art-corner">Anrotex / Engineering</span>
            </div>
            <div className="insight-preview-copy"><p>{article.topic}</p><h3>{article.title}</h3><p>{article.description}</p><span>Read the guide <ArrowRightIcon size={18} aria-hidden="true" /></span></div>
          </TrackedLink>
        ))}</div>
      </div>
    </section>
  );
}
