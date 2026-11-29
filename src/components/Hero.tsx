import { ArrowDown, ArrowUpRight } from "lucide-react";
import TrackedLink from "./TrackedLink";
import CloudScene from "./CloudScene";

export default function Hero() {
  return <section className="cloud-hero">
    <div className="hero-grid" aria-hidden="true" />
    <div className="site-container hero-composition">
      <div className="hero-copy">
        <p className="engineering-label"><span /> Cloud &amp; DevOps engineering</p>
        <h1>Built to ship.<br />Ready to <em>scale.</em></h1>
        <p className="hero-description">Cloud infrastructure that keeps up with your product. We help small teams and agencies build reliable releases, run AWS well and keep costs under control.</p>
        <div className="hero-actions">
          <TrackedLink to="/contact" eventSource="homepage-hero" className="button-primary">Discuss your project <ArrowUpRight size={18} aria-hidden="true" /></TrackedLink>
          <TrackedLink to="/#starting-projects" eventSource="homepage-hero-services" className="button-ghost">Explore starting projects <ArrowDown size={17} aria-hidden="true" /></TrackedLink>
        </div>
        <p className="hero-note">Work directly with our engineers. From first call to handover.</p>
      </div>
      <CloudScene />
    </div>
    <div className="site-container technology-strip" aria-label="Technologies we work with">
      <span className="technology-intro">Your stack.<br />Our working environment.</span>
      {['AWS', 'Terraform', 'Kubernetes', 'GitHub Actions', 'Docker'].map(name => <span className="technology-name" key={name}>{name}</span>)}
    </div>
  </section>;
}
