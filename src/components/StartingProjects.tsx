import { ArrowUpRightIcon } from "@phosphor-icons/react";
import TrackedLink from "./TrackedLink";
import { STARTING_PROJECTS } from "@/lib/starting-projects";
export default function StartingProjects() {
  return <section id="starting-projects" aria-labelledby="starting-projects-heading" className="project-offers"><div className="site-container">
    <div className="section-heading" data-reveal><div><p className="section-kicker">Clear scope. Clear starting point.</p><h2 id="starting-projects-heading" className="heading-2">Start with one<br />well defined project.</h2></div><p className="body-3">Know what you will receive, how long it takes and what it costs before we begin.</p></div>
    <div className="engagement-list">{STARTING_PROJECTS.map((project,index)=><article key={project.focus} className="engagement-row" data-reveal><span className="caption-4 engagement-index">0{index+1}</span><div><h3 className="heading-5">{project.name}</h3><p className="body-6">{project.scope}</p></div><div className="engagement-price"><strong className="heading-5">{project.price}</strong><span className="caption-2">{project.days} business days</span></div><TrackedLink to={project.focus==='terraform-foundation'?'/terraform-aws':`/services#${project.focus}`} eventName="Service Click" eventSource={`homepage-${project.focus}`} className="engagement-link button-sm">View scope <ArrowUpRightIcon size={20} aria-hidden="true" /></TrackedLink></article>)}</div>
    <p className="engagement-terms caption-2">Prices are in US dollars. Delivery starts after scope, access and inputs are agreed. <TrackedLink to="/services#starting-projects" eventName="Service Click" eventSource="homepage-project-terms">See deliverables, exclusions and pricing terms.</TrackedLink></p>
  </div></section>;
}
