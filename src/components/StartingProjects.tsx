import { ArrowUpRightIcon } from "@phosphor-icons/react";
import TrackedLink from "./TrackedLink";
import { STARTING_PROJECTS } from "@/lib/starting-projects";

export default function StartingProjects() {
  return (
    <section id="starting-projects" aria-labelledby="starting-projects-heading" className="project-offers project-offers-early">
      <div className="site-container">
        <div className="section-heading">
          <div><p className="section-kicker">A clear place to start</p><h2 id="starting-projects-heading" className="heading-2">What does your team need?</h2></div>
          <p className="body-3">Compare three fixed-price AWS projects. We quote Azure and Google Cloud work separately.</p>
        </div>
        <div className="offer-comparison">
          {STARTING_PROJECTS.map(project => (
            <article key={project.focus} className="offer-comparison-item">
              <h3>{project.name}</h3>
              <p className="offer-fit">{project.fit}</p>
              <p className="offer-price"><strong>{project.price}</strong><span>{project.days} business days</span></p>
              <p className="offer-summary">{project.summary}</p>
              <div className="offer-actions">
                <TrackedLink to={project.focus === "terraform-foundation" ? "/terraform-aws" : `/services#${project.focus}`} eventName="Service Click" eventSource={`homepage-${project.focus}`} className="underlined-link">View scope <ArrowUpRightIcon size={18} aria-hidden="true" /></TrackedLink>
                <TrackedLink to={project.evidence.path} eventName="Article Click" eventSource={`homepage-example:${project.focus}`} className="offer-example">{project.evidence.label}</TrackedLink>
              </div>
            </article>
          ))}
        </div>
        <p className="engagement-terms caption-2">One-time fees in US dollars. Delivery starts after scope, access and inputs are agreed. Taxes, cloud usage and licenses are additional. <TrackedLink to="/services#pricing-terms" eventName="Service Click" eventSource="homepage-project-terms">Read the pricing terms.</TrackedLink></p>
        <div className="offer-migration"><p>Moving an existing application to AWS?</p><TrackedLink to="/contact?focus=aws-migration" eventSource="homepage-migration" className="underlined-link">Discuss your migration <ArrowUpRightIcon size={18} aria-hidden="true" /></TrackedLink><span>We agree the scope and fee for your application.</span></div>
      </div>
    </section>
  );
}
