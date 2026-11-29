import { ArrowUpRightIcon } from "@phosphor-icons/react";
import TrackedLink from "./TrackedLink";

export default function Hero() {
  return (
    <section className="studio-hero">
      <div className="site-container studio-hero-head">
        <div>
          <p className="section-kicker">Independent cloud &amp; DevOps engineering</p>
          <h1>Cloud &amp; DevOps.<br /><span>Built for what’s next.</span></h1>
        </div>
        <div className="studio-hero-intro">
          <p>We help product teams and agencies build dependable AWS infrastructure, improve releases and get cloud costs under control.</p>
          <TrackedLink to="/contact" eventSource="homepage-hero" className="studio-button">
            Talk to an engineer <span><ArrowUpRightIcon size={20} aria-hidden="true" /></span>
          </TrackedLink>
          <p className="hero-note">Your engineers, from first conversation to handover.</p>
        </div>
      </div>
      <div className="studio-landscape">
        <div className="landscape-image">
          <img src="/images/studio/infrastructure-wide.webp" srcSet="/images/studio/infrastructure-small.webp 960w, /images/studio/infrastructure-wide.webp 1942w" sizes="100vw" width="1942" height="809" alt="" fetchPriority="high" />
        </div>
        <div className="landscape-caption"><span>Architecture. Delivery. Operations.</span><span>Connected by good engineering.</span></div>
        <a href="#expertise" className="landscape-explore" aria-label="Explore Anrotex services"><span>Explore</span><ArrowUpRightIcon size={22} aria-hidden="true" /></a>
      </div>
      <div className="site-container technology-strip">
        <p>Built around<br />your stack.</p>
        <span>AWS</span><span>Terraform</span><span>Kubernetes</span><span>GitHub Actions</span><span>Docker</span>
      </div>
    </section>
  );
}
