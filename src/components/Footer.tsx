import { ArrowUpRightIcon as ArrowUpRight, LinkedinLogoIcon as Linkedin } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import TrackedLink from "./TrackedLink";
import { ANALYTICS_PREFERENCES_EVENT, GA4_CONFIGURED } from "@/lib/analytics";

const serviceLinks = [
  { label: "DevOps consulting", href: "/devops-consulting" },
  { label: "Microsoft Azure", href: "/azure-consulting" },
  { label: "Google Cloud", href: "/google-cloud-consulting" },
  { label: "AWS cost optimization", href: "/aws-cost-optimization" },
  { label: "Kubernetes scaling", href: "/kubernetes-scaling" },
  { label: "CI/CD automation", href: "/ci-cd-automation" },
  { label: "Terraform AWS setup", href: "/terraform-aws" },
  { label: "For development agencies", href: "/solutions" },
];

const companyLinks = [
  { label: "About Anrotex", href: "/about" },
  { label: "Engineering project", href: "/portfolio/cloud-operations" },
  { label: "Case studies", href: "/case-studies" },
  { label: "Insights", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const Footer = () => (
  <footer className="site-footer bg-brand-navy px-6 pb-8 pt-20 text-brand-off-white">
    <div className="container">
      <div className="footer-invitation">
        <div><p className="engineering-label">Let’s build what’s next</p><h2>Tell us what<br />you’re building.</h2><p className="footer-intro">A first conversation with an engineer. A clear plan for the work ahead.</p></div>
        <TrackedLink to="/contact" eventSource="footer-project" className="footer-arrow" aria-label="Discuss your next project"><ArrowUpRight aria-hidden="true" /></TrackedLink>
      </div>
      <div className="grid gap-12 border-b border-brand-mint/20 pb-16 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr]">
        <div>
          <Link
            to="/"
            className="group inline-flex items-center gap-3 text-3xl font-bold tracking-[-0.04em]"
            aria-label="Anrotex home"
          >
            <img
              src="/Anrotex-mark.png"
              alt=""
              width="48"
              height="48"
              loading="lazy"
              decoding="async"
              className="h-12 w-12 shrink-0 object-contain brightness-0 invert"
              aria-hidden="true"
            />
            <span className="inline-flex items-center gap-2">
              Anrotex
            </span>
          </Link>
          <a
            href="https://www.linkedin.com/company/anrotex-solutions/"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex w-fit items-center gap-2 text-sm text-brand-stone transition hover:text-brand-off-white"
            aria-label="Follow Anrotex Solutions on LinkedIn"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            LinkedIn
          </a>
          <p className="mt-5 max-w-md leading-relaxed text-brand-stone">
            Cloud, DevOps and platform engineering for teams that
            need to ship faster, run reliably, and spend less.
          </p>
          <TrackedLink
            eventSource="footer-consultation"
            to="/contact"
            className="mt-7 inline-flex items-center gap-2 font-bold text-brand-yellow"
          >
            Discuss your project
            <ArrowUpRight className="h-4 w-4" />
          </TrackedLink>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-mint">
            Services
          </h3>
          <div className="mt-5 space-y-3">
            {serviceLinks.map((link) => (
              <TrackedLink
                eventName="Service Click"
                eventSource="footer-service"
                key={link.href}
                to={link.href}
                className="block text-sm text-brand-stone transition hover:text-brand-off-white"
              >
                {link.label}
              </TrackedLink>
            ))}
          </div>
        </div>

        <div>
          <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-mint">
            Company
          </h3>
          <div className="mt-5 space-y-3">
            {companyLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="block text-sm text-brand-stone transition hover:text-brand-off-white"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="https://techbehemoths.com/company/anrotex-it-systems-llp"
              target="_blank"
              rel="noopener"
              data-techbehemoths-verification=""
              className="block text-sm text-brand-stone transition hover:text-brand-off-white"
            >
              Verified on TechBehemoths
            </a>
            <a
              href="https://www.goodfirms.co/company/anrotex-it-systems-llp"
              target="_blank"
              rel="noopener noreferrer"
              className="block text-sm text-brand-stone transition hover:text-brand-off-white"
            >
              Listed on GoodFirms
            </a>
          </div>
          <div className="mt-7 space-y-2 text-sm text-brand-stone">
            <h3 className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-brand-mint">Our product</h3>
            <a href="https://revenue.anrotex.com/?utm_source=anrotex&utm_medium=referral&utm_campaign=venpalo-product" className="block font-semibold text-brand-off-white hover:underline">
              Venpalo — usage-based billing reconciliation <span aria-hidden="true">↗</span>
            </a>
            <p className="pb-4 text-sm">Compare usage, agreed terms and draft invoices. Try the guided synthetic demo.</p>
            <a href="mailto:sales@anrotex.com" className="block hover:text-brand-off-white">
              sales@anrotex.com
            </a>
            <a href="tel:+917972702722" className="block hover:text-brand-off-white">
              +91 79727 02722
            </a>
            <p>Pune, India</p>
            <p className="font-semibold text-brand-off-white">LLPIN : ACY-8754</p>
          </div>
        </div>
      </div>

      <div className="footer-wordmark" aria-hidden="true">Anrotex<ArrowUpRight weight="light" /></div>
      <nav aria-label="Policies" className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-7 text-xs text-brand-stone">
        <Link to="/privacy-policy" className="underline underline-offset-2 hover:text-brand-off-white">Privacy policy</Link>
        <Link to="/terms-of-use" className="underline underline-offset-2 hover:text-brand-off-white">Website terms</Link>
        <Link to="/downloads-policy" className="underline underline-offset-2 hover:text-brand-off-white">Download terms &amp; safe use</Link>
        {GA4_CONFIGURED && <button type="button" className="w-fit underline underline-offset-2 hover:text-brand-off-white" onClick={() => window.dispatchEvent(new Event(ANALYTICS_PREFERENCES_EVENT))}>Cookie preferences</button>}
      </nav>
      <div className="flex flex-col gap-3 pt-5 text-xs text-brand-stone sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} Anrotex. All rights reserved.</p>
        <p>Cloud engineering with measurable outcomes.</p>
      </div>
    </div>
  </footer>
);

export default Footer;
