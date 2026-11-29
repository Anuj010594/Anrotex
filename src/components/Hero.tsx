import { ArrowUpRightIcon } from "@phosphor-icons/react";
import TrackedLink from "./TrackedLink";
import CloudScene from "./CloudScene";

export default function Hero() {
  return <section className="cloud-hero">
    <div className="site-container hero-composition">
      <div className="hero-copy">
        <p className="section-kicker">Anrotex / Cloud &amp; DevOps engineering</p>
        <h1 className="heading-1">Your product moves fast.<br />Your cloud should too.</h1>
      </div>
      <div className="hero-intro">
        <p className="hero-description body-3">We build and improve the AWS infrastructure behind growing products. Reliable releases, clear costs and systems your team can run.</p>
        <div className="hero-actions"><TrackedLink to="/contact" eventSource="homepage-hero" className="button-primary button-md">Discuss your project <ArrowUpRightIcon size={20} aria-hidden="true" /></TrackedLink></div>
        <p className="hero-note caption-2">For product teams and development agencies.<br />A free first conversation. A clear scope before we begin.</p>
      </div>
    </div>
    <div className="site-container"><CloudScene /></div>
    <div className="site-container hero-proof">
      <p className="caption-2">Engineering with AWS, Terraform, Kubernetes and GitHub Actions.</p>
      <TrackedLink to="/case-studies/fintech-aws-cost-reduction" eventName="Case Study Click" eventSource="homepage-proof" className="caption-1"><strong>42% lower AWS spend.</strong> See the payments platform case study <ArrowUpRightIcon size={16} aria-hidden="true" /></TrackedLink>
    </div>
  </section>;
}
