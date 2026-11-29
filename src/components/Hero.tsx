import { ArrowUpRightIcon } from "@phosphor-icons/react";
import TrackedLink from "./TrackedLink";

export default function Hero() {
  return (
    <section className="flow-hero">
      <div className="site-container">
        <div className="flow-hero-copy">
          <p className="section-kicker">Cloud &amp; DevOps engineering</p>
          <h1>Ship confidently.<br />Keep cloud costs<br />under control.</h1>
          <p className="flow-introduction">AWS infrastructure, release automation and Terraform for product teams and development agencies.</p>
          <div className="hero-actions"><TrackedLink to="#release-story" eventName="Case Study Click" eventSource="homepage-hero-work" className="studio-button">Explore our work <span><ArrowUpRightIcon size={20} aria-hidden="true" /></span></TrackedLink><TrackedLink to="/contact" eventSource="homepage-hero" className="underlined-link">Talk to an engineer <ArrowUpRightIcon size={18} aria-hidden="true" /></TrackedLink></div>
          <p className="hero-note">Your engineers, from first conversation to handover.</p>
        </div>
        <div className="flow-architecture" aria-hidden="true">
          <img src="/images/studio/infrastructure-drawing.webp" srcSet="/images/studio/infrastructure-drawing-small.webp 960w, /images/studio/infrastructure-drawing.webp 1942w" sizes="(max-width: 767px) 720px, 85vw" width="1942" height="809" alt="" fetchPriority="high" />
        </div>
        <div className="technology-strip"><p>Built around your stack</p><span>AWS</span><span>Terraform</span><span>Kubernetes</span><span>GitHub Actions</span><span>Docker</span></div>
      </div>
    </section>
  );
}
