import { ArrowUpRightIcon } from "@phosphor-icons/react";
import TrackedLink from "./TrackedLink";
import ServiceSculpture from "./ServiceSculpture";

export default function Hero() {
  return (
    <section className="flow-hero exact-sculpture-hero">
      <div className="sculpture-hero-stage">
        <div className="flow-hero-copy">
          <h1><span>Your team builds the product.</span> <span>We handle the cloud.</span></h1>
          <p className="flow-introduction">AWS, Terraform and release automation for small teams.</p>
          <div className="hero-actions"><TrackedLink to="#release-story" eventName="Case Study Click" eventSource="homepage-hero-work" className="studio-button">Explore our work <span><ArrowUpRightIcon size={20} aria-hidden="true" /></span></TrackedLink><TrackedLink to="/contact" eventSource="homepage-hero" className="underlined-link">Talk to an engineer <ArrowUpRightIcon size={18} aria-hidden="true" /></TrackedLink></div>
          <p className="hero-note">Talk directly to the engineers doing the work.</p>
        </div>
        <ServiceSculpture />
      </div>
      <div className="site-container">
        <div className="technology-strip"><p>Built around your stack</p><span>AWS</span><span>Terraform</span><span>Kubernetes</span><span>GitHub Actions</span><span>Docker</span></div>
      </div>
    </section>
  );
}
