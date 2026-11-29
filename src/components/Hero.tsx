import { ArrowUpRightIcon } from "@phosphor-icons/react";
import TrackedLink from "./TrackedLink";

export default function Hero() {
  return (
    <section className="flow-hero">
      <div className="site-container">
        <div className="flow-hero-copy">
          <p className="section-kicker">Cloud &amp; DevOps engineering</p>
          <h1>Cloud &amp; DevOps.<br />Built for what’s next.</h1>
          <p className="flow-introduction">We help product teams and agencies build dependable AWS infrastructure, improve releases and get cloud costs under control.</p>
          <TrackedLink to="/contact" eventSource="homepage-hero" className="studio-button">Talk to an engineer <span><ArrowUpRightIcon size={20} aria-hidden="true" /></span></TrackedLink>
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
