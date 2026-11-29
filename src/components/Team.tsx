import { ArrowUpRightIcon } from "@phosphor-icons/react";
import TrackedLink from "./TrackedLink";

export default function Team({ showAboutLink = true }: { showAboutLink?: boolean }) {
  return (
    <section id="team" className="team-section">
      <div className="site-container team-layout">
        <div data-reveal><p className="section-kicker">Small team. Close to the work.</p><h2>Your engineers.<br /><span>From start to finish.</span></h2><p>Work directly with Anrotex’s founders on architecture, implementation and handover.</p>{showAboutLink && <TrackedLink to="/about" eventName="Service Click" eventSource="homepage-about" className="underlined-link">Get to know Anrotex <ArrowUpRightIcon size={20} aria-hidden="true" /></TrackedLink>}</div>
        <div className="team-list" data-reveal>
          <div className="team-person"><span>01</span><div><h3>Rohan</h3><p>Founder · DevOps engineer</p><p>Cloud architecture, CI/CD, Kubernetes and reliability.</p></div></div>
          <div className="team-person"><span>02</span><div><h3>Anuj Dhadge</h3><p>Co-founder · DevOps engineer</p><p>Application architecture, AWS cost reviews and infrastructure delivery.</p><a href="https://www.linkedin.com/in/anuj-dhadge-929963408/" className="underlined-link">Connect on LinkedIn <ArrowUpRightIcon size={16} aria-hidden="true" /></a></div></div>
        </div>
      </div>
    </section>
  );
}
