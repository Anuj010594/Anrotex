import { ArrowUpRightIcon, BracketsCurlyIcon, GitBranchIcon, ChartLineDownIcon, CirclesFourIcon } from "@phosphor-icons/react";
import TrackedLink from "./TrackedLink";

const services = [
  { title: "A foundation you can build on.", name: "Cloud infrastructure", description: "Repeatable AWS environments, clear access controls and Terraform your team can maintain.", path: "/terraform-aws", icon: BracketsCurlyIcon },
  { title: "A better path to production.", name: "CI/CD & release engineering", description: "Build, test and deploy with fewer manual steps and a recovery plan when a release fails.", path: "/ci-cd-automation", icon: GitBranchIcon },
  { title: "Every cloud dollar, considered.", name: "AWS cost optimization", description: "Understand the bill, find the waste and make changes that protect performance.", path: "/aws-cost-optimization", icon: ChartLineDownIcon },
  { title: "Ready for the next busy day.", name: "Kubernetes & operations", description: "Scaling, monitoring and reliability shaped around how your application actually runs.", path: "/kubernetes-scaling", icon: CirclesFourIcon },
];

export default function Services() {
  return (
    <section id="expertise" className="expertise-section">
      <div className="site-container">
        <div className="studio-section-head" data-reveal>
          <p className="section-kicker">What we do</p>
          <div><h2>More room to build.<br /><span>Less holding you back.</span></h2>
            <p>Bring us the infrastructure work that needs attention. We work with your engineers, agree a clear scope and see it through.</p>
          </div>
        </div>
        <div className="capability-grid">
          {services.map(({ icon: Icon, ...service }, index) => (
            <TrackedLink key={service.path} to={service.path} eventName="Service Click" eventSource="homepage-services" className="capability" data-reveal>
              <div className="capability-top"><Icon size={32} weight="light" aria-hidden="true" /><span>0{index + 1}</span></div>
              <p className="capability-name">{service.name}</p><h3>{service.title}</h3>
              <p className="capability-description">{service.description}</p>
              <span className="capability-arrow"><ArrowUpRightIcon size={22} aria-hidden="true" /></span>
            </TrackedLink>
          ))}
        </div>
        <div className="expertise-bottom">
          <TrackedLink to="/solutions" eventName="Service Click" eventSource="homepage-agencies">Delivering for a client? Meet your cloud delivery partner. <ArrowUpRightIcon size={18} aria-hidden="true" /></TrackedLink>
          <TrackedLink to="/services" eventName="Service Click" eventSource="homepage-services-overview" className="underlined-link">Compare all services <ArrowUpRightIcon size={18} aria-hidden="true" /></TrackedLink>
        </div>
      </div>
    </section>
  );
}
