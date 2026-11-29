import { ArrowUpRightIcon } from "@phosphor-icons/react";
import TrackedLink from "./TrackedLink";
const services = [
  { title: "Spend less on the right things.", name: "AWS cost optimization", description: "Find the waste worth fixing. Understand cost, performance and risk before changing your infrastructure.", link: "/aws-cost-optimization" },
  { title: "Make releases routine.", name: "CI/CD automation", description: "Build a repeatable route from commit to deployment, with checks and a recovery path your team understands.", link: "/ci-cd-automation" },
  { title: "Build a foundation you can repeat.", name: "Terraform & AWS", description: "Put environments, permissions and networking into code. Leave with a setup your engineers can maintain.", link: "/terraform-aws" },
  { title: "Keep the application dependable.", name: "Kubernetes & operations", description: "Improve scaling, monitoring and recovery around the way your application actually behaves.", link: "/kubernetes-scaling" },
];
export default function Services() {
  return <section id="services" className="services-section"><div className="site-container services-layout">
    <div className="services-intro" data-reveal><p className="section-kicker">What we help you change</p><h2 className="heading-2">Good products need<br />solid foundations.</h2><p className="body-3">Bring us the infrastructure work holding your team back. We will agree a useful first step and build it with you.</p><TrackedLink to="/services" eventSource="services-intro" className="text-link button-sm">Compare all services <ArrowUpRightIcon size={20} aria-hidden="true" /></TrackedLink><TrackedLink to="/solutions" eventName="Service Click" eventSource="homepage-agency" className="agency-note caption-1">Delivering for a client? Explore agency support <ArrowUpRightIcon size={16} aria-hidden="true" /></TrackedLink></div>
    <div className="service-list">{services.map((service,index)=><TrackedLink key={service.name} to={service.link} eventName="Service Click" eventSource={`services-card:${service.name}`} className="service-row" data-reveal><span className="service-index caption-4">0{index+1}</span><div><p className="service-name caption-2">{service.name}</p><h3 className="heading-5">{service.title}</h3><p className="body-6">{service.description}</p></div><ArrowUpRightIcon size={24} aria-hidden="true" /></TrackedLink>)}</div>
  </div></section>;
}
