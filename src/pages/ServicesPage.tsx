import Navbar from "@/components/Navbar";
import CloudOperationsCard from "@/components/CloudOperationsCard";
import MigrationEnquiry from "@/components/MigrationEnquiry";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ServiceHero from "@/components/ServiceHero";
import SEO from "@/components/SEO";
import TrackedLink from "@/components/TrackedLink";
import { ArrowDownIcon, ArrowRightIcon as ArrowRight, CheckCircleIcon as CheckCircle2 } from "@phosphor-icons/react";
import { breadcrumbSchema, projectCatalogSchema } from "@/lib/seo";
import { STARTING_PROJECTS } from "@/lib/starting-projects";
import { useLocation } from "react-router-dom";

const engagements = [
  {
    name: "AWS cost optimization",
    problem: "Your AWS bill is growing faster than your workload.",
    description: "Start with a focused cost review when you need to understand waste, compare savings options, and protect the performance your customers rely on.",
    deliverables: ["A cost baseline and prioritized findings", "Savings estimates with assumptions and risk checks", "An implementation sequence and a way to measure the result"],
    preparation: "Recent billing reports, your main workloads, and any Savings Plans or reservations already in place.",
    path: "/aws-cost-optimization",
    focus: "aws-audit",
    action: "Explore the AWS cost audit",
  },
  {
    name: "CI/CD automation",
    problem: "Releases take too long or need too many manual steps.",
    description: "Start with one application's release pipeline. Improve the route from commit to deployment, with the checks and recovery steps your application needs.",
    deliverables: ["A review of release bottlenecks and failure points", "Automated build, test and deployment workflows", "Release checks, recovery instructions and team handover"],
    preparation: "Your repository and pipeline tools, a recent release example, and the checks needed before production changes.",
    path: "/ci-cd-automation",
    focus: "cicd",
    action: "Explore CI/CD automation",
  },
  {
    name: "Kubernetes reliability and scaling",
    problem: "Traffic spikes, unstable workloads or cluster costs are hard to predict.",
    description: "Review how your workloads use resources, respond to demand and recover from disruption before changing capacity or scaling rules.",
    deliverables: ["A review of resource requests, limits and scaling behavior", "Workload and cluster changes tested against agreed load", "Availability checks and operating guidance for your team"],
    preparation: "Cluster and workload details, recent incidents, traffic patterns, and the metrics you already collect.",
    path: "/kubernetes-scaling",
    focus: "kubernetes",
    action: "Explore Kubernetes engineering",
  },
  {
    name: "DevOps and cloud engineering",
    problem: "Infrastructure, monitoring and delivery need to work together.",
    description: "Start with a defined piece of infrastructure work, such as a repeatable Terraform environment or useful monitoring and alerts. If the work spans several areas, agree what to tackle first.",
    deliverables: ["A prioritized plan across your infrastructure and delivery process", "Agreed changes to infrastructure, monitoring or operational workflows", "Documentation and handover so your team can maintain the changes"],
    preparation: "An outline of your platform, the biggest operational problems, and the outcome and timeline you have in mind.",
    path: "/devops-consulting",
    focus: "devops",
    action: "Explore DevOps consulting",
  },
];

export default function ServicesPage() {
  const { hash } = useLocation();
  return (
    <>
      <SEO
        title="DevOps & Cloud Engineering Services | Anrotex"
        description="Compare AWS project prices and explore Azure and Google Cloud consulting. Get help with migrations, cloud costs, Terraform, CI/CD and Kubernetes."
        path="/services"
        structuredData={[breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]), projectCatalogSchema]}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="services-page service-studio-page min-h-screen" data-section-target={hash || undefined}>
        <ServiceHero service="services">
          <nav className="cloud-choice" aria-label="Cloud services">
            <a href="#aws-projects">AWS projects</a>
            <TrackedLink to="/azure-consulting" eventName="Service Click" eventSource="services-azure">Microsoft Azure</TrackedLink>
            <TrackedLink to="/google-cloud-consulting" eventName="Service Click" eventSource="services-gcp">Google Cloud</TrackedLink>
          </nav>
          <h2 id="aws-projects" className="scroll-mt-28 mt-6 text-xl font-semibold">Fixed-price AWS projects</h2>
          <nav className="project-comparison" aria-label="Project prices and delivery times">
            {STARTING_PROJECTS.map(project => (
              <a key={project.focus} href={`#${project.focus}`}>
                <span><strong>{project.name}</strong>{project.shortScope}</span>
                <span><strong>{project.price}</strong>{project.days} business days</span>
                <ArrowDownIcon size={16} aria-hidden="true" />
              </a>
            ))}
          </nav>
          <p className="project-timing">
            Timelines start once we agree on the scope and have the access and information we need.{" "}
            <a href="#aws-migration">AWS migrations</a> and projects on Azure or Google Cloud are priced separately.
          </p>
        </ServiceHero>
        <section id="starting-projects" aria-labelledby="starting-projects-heading" className="scroll-mt-24 bg-brand-off-white px-6 pb-20 md:pb-28">
          <div className="container">
            <h2 id="starting-projects-heading" className="text-3xl font-bold tracking-tight text-brand-navy md:text-4xl">What each AWS project includes</h2>
            <p className="mt-4 max-w-3xl leading-relaxed text-brand-teal">See what we deliver, what we need from you and how we check the work. We agree on the scope in writing before you commit.</p>
            <div className="service-offer-list">
              {STARTING_PROJECTS.map((project) => {
                const image = `/images/studio/service-${project.focus === "aws-review" ? "aws" : project.focus === "cicd-setup" ? "cicd" : "terraform"}-small`;
                return (
                <article id={project.focus} key={project.focus} className="service-offer scroll-mt-24" data-reveal>
                  <div className="service-offer-intro">
                  <h3 className="text-2xl font-bold tracking-tight text-brand-navy">{project.name}</h3>
                  <p className="mt-5 text-3xl font-bold text-brand-navy">{project.price}<span className="ml-2 text-sm font-normal">one-time fee</span></p>
                  <p className="mt-2 font-semibold text-brand-teal">{project.days} business days after agreed access and inputs</p>
                  <p className="mt-5 leading-relaxed text-brand-teal">{project.scope}</p>
                  <picture>
                    <source type="image/avif" srcSet={`${image}.avif`} />
                    <img className="service-offer-image" src={`${image}.webp`} width="750" height="500" loading="lazy" decoding="async" alt="" />
                  </picture>
                  </div>
                  <div className="service-offer-detail">
                  <h4 className="font-bold text-brand-navy">What you receive</h4>
                  <ul className="mt-3 space-y-3">
                    {project.deliverables.map((deliverable) => (
                      <li key={deliverable} className="flex gap-3 leading-relaxed text-brand-teal"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" /><span>{deliverable}</span></li>
                    ))}
                  </ul>
                  <details className="mt-6 border-t border-brand-navy/15 pt-4">
                    <summary className="cursor-pointer font-semibold text-brand-navy underline underline-offset-4">Inputs, exclusions and completion checks</summary>
                    <h4 className="mt-5 font-bold text-brand-navy">What we need from you</h4>
                    <p className="mt-2 text-sm leading-relaxed text-brand-teal">{project.inputs}</p>
                    <h4 className="mt-5 font-bold text-brand-navy">Outside this scope</h4>
                    <p className="mt-2 text-sm leading-relaxed text-brand-teal">{project.exclusions}</p>
                    <h4 className="mt-5 font-bold text-brand-navy">How we confirm completion</h4>
                    <p className="mt-2 text-sm leading-relaxed text-brand-teal">{project.acceptance}</p>
                  </details>
                  <TrackedLink to={`/contact?focus=${project.focus}`} eventSource={`services-project:${project.focus}`} className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-navy px-5 py-3 text-sm font-bold text-brand-off-white transition hover:bg-brand-teal">
                    {project.action} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </TrackedLink>
                  <p className="mt-4 text-sm leading-relaxed text-brand-teal">{project.evidence.description}</p>
                  <TrackedLink to={project.evidence.path} eventName="Service Click" eventSource={project.focus === "aws-review" ? "services-aws-preview" : `services-example:${project.focus}`} className="mt-3 inline-block font-semibold text-brand-navy underline underline-offset-4">{project.evidence.label}</TrackedLink>
                  {project.focus === "terraform-foundation" && <TrackedLink to="/terraform-aws" eventName="Service Click" eventSource="services-terraform-details" className="mt-4 inline-block font-semibold text-brand-navy underline underline-offset-4">Explore the Terraform setup and handover</TrackedLink>}
                  </div>
                </article>
                );
              })}
            </div>
            <p id="pricing-terms" className="mt-6 max-w-4xl scroll-mt-24 text-sm leading-relaxed text-brand-teal">Prices are in USD for the scope shown. Applicable taxes, AWS and CI usage, and third-party licenses are additional. Delivery runs Monday–Friday from the agreed kickoff after required inputs and access are available; delays in client inputs or approvals move the delivery date. Additional work is quoted separately.</p>
            <p className="mt-3 max-w-4xl text-sm leading-relaxed text-brand-teal">Each project includes one consolidated feedback or clarification round. Implementation projects include progress updates at least twice weekly, documentation in your team's repository and correction of reproducible defects in our delivered configuration reported within 14 calendar days of handover. Ongoing operations and new features are scoped separately.</p>
            <p className="mt-5 max-w-3xl leading-relaxed text-brand-teal">Need a broader review across accounts or a detailed savings roadmap? <TrackedLink to="/aws-cost-optimization" eventName="Service Click" eventSource="services-project-broader-audit" className="font-semibold text-brand-navy underline underline-offset-4">Explore the separately scoped AWS cost optimization audit.</TrackedLink></p>
            <p className="mt-4 max-w-3xl leading-relaxed text-brand-teal">Working through the bill yourself? Follow our <TrackedLink to="/blog/reduce-aws-costs#why-bill-increased" eventName="Article Click" eventSource="services-aws-cost-guide" className="font-semibold text-brand-navy underline underline-offset-4">AWS cost reduction checklist</TrackedLink> to find which charges changed and decide what to investigate first.</p>
          </div>
        </section>
        <MigrationEnquiry source="services" />
        <section id="service-questions" aria-labelledby="service-questions-heading" className="scroll-mt-24 border-y border-brand-navy/10 bg-brand-mint/30 px-6 py-16 md:py-20">
          <div className="container max-w-4xl">
            <h2 id="service-questions-heading" className="text-3xl font-bold tracking-tight text-brand-navy md:text-4xl">Which project fits your team?</h2>
            <div className="mt-8 space-y-8 text-brand-teal">
              <article>
                <h3 className="text-xl font-bold text-brand-navy">Do we need an AWS review, a pipeline or new infrastructure?</h3>
                <p className="mt-3 leading-relaxed">Choose the <a href="#aws-review" className="font-semibold underline underline-offset-4">AWS Infrastructure Review</a> to understand cost, access and reliability concerns in one existing workload. Choose <a href="#cicd-setup" className="font-semibold underline underline-offset-4">CI/CD Pipeline Setup</a> when your application and AWS staging environment already work, but releases need automation. Choose the <TrackedLink to="/terraform-aws" eventName="Service Click" eventSource="services-answer-foundation" className="font-semibold underline underline-offset-4">Terraform AWS Foundation</TrackedLink> when a working stateless application needs new ECS Fargate infrastructure.</p>
              </article>
              <article>
                <h3 className="text-xl font-bold text-brand-navy">What does each project cost, and how long does it take?</h3>
                <ul className="mt-3 space-y-2 leading-relaxed">{STARTING_PROJECTS.map(project => <li key={project.focus}><a href={`#${project.focus}`} className="font-semibold underline underline-offset-4">{project.name}</a>: {project.price}, delivered in {project.days} business days after agreed access and inputs.</li>)}</ul>
                <p className="mt-3 leading-relaxed">These are one-time fees for the scope shown. Taxes, cloud and CI usage, and third-party licenses are additional. <a href="#pricing-terms" className="font-semibold underline underline-offset-4">Read the pricing and delivery terms.</a></p>
              </article>
              <article>
                <h3 className="text-xl font-bold text-brand-navy">Does the AWS review include changes to our systems?</h3>
                <p className="mt-3 leading-relaxed">The review delivers an architecture overview, resource inventory and prioritized findings, followed by a 60-minute walkthrough. Implementation is quoted separately. <TrackedLink to="/aws-review-preview" eventName="Service Click" eventSource="services-answer-review-preview" className="font-semibold underline underline-offset-4">See a review finding and action plan.</TrackedLink></p>
              </article>
              <article>
                <h3 className="text-xl font-bold text-brand-navy">Can a development agency hire Anrotex for a client project?</h3>
                <p className="mt-3 leading-relaxed">Yes. We work alongside your technical or delivery lead on the agreed cloud infrastructure or deployment work. We confirm client access, responsibilities and handover before starting. <TrackedLink to="/solutions" eventName="Service Click" eventSource="services-answer-agency" className="font-semibold underline underline-offset-4">Read how agency delivery works.</TrackedLink></p>
              </article>
              <article>
                <h3 className="text-xl font-bold text-brand-navy">What can we inspect before booking?</h3>
                <p className="mt-3 leading-relaxed">Explore the <TrackedLink to="/portfolio/cloud-operations" eventName="Case Study Click" eventSource="services-answer-project" className="font-semibold underline underline-offset-4">Cloud Operations architecture and code</TrackedLink>, follow the <TrackedLink to="/blog/aws-lambda-rollback-github-actions" eventName="Article Click" eventSource="services-answer-rollback" className="font-semibold underline underline-offset-4">Lambda rollback walkthrough and tests</TrackedLink>, or use the <TrackedLink to="/blog/reduce-aws-costs#worksheet" eventName="Article Click" eventSource="services-answer-worksheet" className="font-semibold underline underline-offset-4">AWS cost-review worksheet</TrackedLink>. Each resource explains the checks and limits for applying the approach.</p>
              </article>
              <article>
                <h3 className="text-xl font-bold text-brand-navy">Where is the team based, and how do we start?</h3>
                <p className="mt-3 leading-relaxed">Anrotex IT Systems LLP is based in Pune, India and works remotely with small product teams and agencies. <TrackedLink to="/about#where-we-work" eventName="Service Click" eventSource="services-answer-location" className="font-semibold underline underline-offset-4">See the countries we serve and meet the engineers.</TrackedLink> <TrackedLink to="/contact" eventSource="services-answer-enquiry" className="font-semibold underline underline-offset-4">Send a short outline of your workload and timeline</TrackedLink> to arrange a free 30-minute consultation. We reply within one business day and agree the scope before you commit.</p>
              </article>
            </div>
          </div>
        </section>
        <section aria-labelledby="your-team" className="bg-brand-off-white px-6 pb-16 pt-16 md:pb-20 md:pt-20">
          <div className="container">
            <h2 id="your-team" className="max-w-3xl text-3xl font-bold tracking-tight text-brand-navy">Extra engineering help for the work ahead.</h2>
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              <article className="flex flex-col rounded-3xl border border-brand-navy/15 bg-brand-mint/35 p-6 md:p-8">
                <h3 className="text-2xl font-bold tracking-tight text-brand-navy">For small product teams</h3>
                <p className="mt-4 leading-relaxed text-brand-teal">When a migration, unreliable releases or rising cloud costs need attention alongside product development, bring us a defined part of the work. We work with your founder, engineering lead or platform team.</p>
                <p className="mt-4 leading-relaxed text-brand-teal">Start with one workload or release pipeline. Agree the checks, deliver the changes and leave your engineers with the configuration and operating instructions.</p>
                <TrackedLink to="/contact?focus=devops" eventSource="services-product-team" className="mt-auto inline-flex items-center gap-2 pt-6 font-bold text-brand-navy underline underline-offset-4">Discuss your product's infrastructure <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /></TrackedLink>
              </article>
              <article className="flex flex-col rounded-3xl border border-brand-navy/15 bg-brand-stone/55 p-6 md:p-8">
                <h3 className="text-2xl font-bold tracking-tight text-brand-navy">For agencies and delivery partners</h3>
                <p className="mt-4 leading-relaxed text-brand-teal">When a client project needs cloud setup, deployment automation or infrastructure changes, add engineering help for that part of the delivery. Work with us through your technical or delivery lead.</p>
                <p className="mt-4 leading-relaxed text-brand-teal">Start with one client environment or deployment workflow. Agree access, review responsibilities and handover with your team before the work begins.</p>
                <TrackedLink to="/solutions" eventName="Service Click" eventSource="services-agency" className="mt-auto inline-flex items-center gap-2 pt-6 font-bold text-brand-navy underline underline-offset-4">Explore support for your client projects <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /></TrackedLink>
              </article>
            </div>
          </div>
        </section>
        <section aria-labelledby="choose-service" className="bg-brand-off-white px-6 pb-20 md:pb-28">
          <div className="container">
            <div className="mb-10 flex flex-col items-start justify-between gap-5 md:flex-row md:items-end">
              <div>
                <h2 id="choose-service" className="text-3xl font-bold tracking-tight text-brand-navy">Where would you like to start?</h2>
                <p className="mt-3 max-w-2xl leading-relaxed text-brand-teal">Compare the starting points below. If your challenge crosses several areas, we can help you choose the first step.</p>
                <p className="mt-3 max-w-2xl leading-relaxed text-brand-teal">Reviews can stand alone. We agree the scope of any implementation separately, so you can decide what to change next.</p>
              </div>
              <TrackedLink to="/contact" eventSource="services-help-choose" className="inline-flex shrink-0 items-center gap-2 font-bold text-brand-navy underline underline-offset-4">
                Help me choose <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </TrackedLink>
            </div>
            <div className="grid gap-6 lg:grid-cols-2">
              {engagements.map((engagement) => (
                <article key={engagement.path} className="flex flex-col rounded-3xl border border-brand-navy/15 bg-brand-stone/45 p-6 md:p-8">
                  <h3 className="text-2xl font-bold tracking-tight text-brand-navy">{engagement.name}</h3>
                  <p className="mt-4 font-semibold text-brand-navy">{engagement.problem}</p>
                  <p className="mt-3 leading-relaxed text-brand-teal">{engagement.description}</p>
                  <h4 className="mt-7 font-bold text-brand-navy">What we can deliver</h4>
                  <ul className="mt-3 space-y-3">
                    {engagement.deliverables.map((deliverable) => (
                      <li key={deliverable} className="flex gap-3 leading-relaxed text-brand-teal"><CheckCircle2 className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" /><span>{deliverable}</span></li>
                    ))}
                  </ul>
                  <h4 className="mt-7 font-bold text-brand-navy">Bring to the first conversation</h4>
                  <p className="mt-2 leading-relaxed text-brand-teal">{engagement.preparation}</p>
                  <div className="mt-auto flex flex-wrap items-center gap-x-6 gap-y-4 pt-8">
                    <TrackedLink to={engagement.path} eventName="Service Click" eventSource="services-comparison" className="inline-flex items-center gap-2 font-bold text-brand-navy underline underline-offset-4">
                      {engagement.action} <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </TrackedLink>
                    <TrackedLink to={`/contact?focus=${engagement.focus}`} eventSource={`services-enquiry:${engagement.focus}`} className="text-sm font-semibold text-brand-navy underline underline-offset-4">Discuss your project</TrackedLink>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="working-together" className="border-y border-brand-navy/10 bg-brand-stone/40 px-6 py-20 md:py-28">
          <div className="container">
            <h2 id="working-together" className="max-w-3xl text-3xl font-bold tracking-tight text-brand-navy md:text-4xl">Agree the scope. Test the change. Leave your team ready.</h2>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {[
                ["01", "Start with a focused review", "Discuss the problem, your current setup and the outcome you need. Agree the deliverables, access, responsibilities and commercial terms before work begins."],
                ["02", "Implement with clear checks", "Work through the agreed changes with your team. Define how performance, cost or release reliability will be checked, and how a change can be reversed when needed."],
                ["03", "Hand over what has changed", "Review the result against the starting point. Walk through the configuration, operating instructions and remaining decisions so your team can run and maintain the work."],
              ].map(([number, title, description]) => (
                <article key={number} className="border-t border-brand-navy/20 pt-6">
                  <p className="text-sm font-bold text-brand-teal">{number}</p>
                  <h3 className="mt-4 text-xl font-bold text-brand-navy">{title}</h3>
                  <p className="mt-3 leading-relaxed text-brand-teal">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section aria-labelledby="first-conversation" className="bg-brand-off-white px-6 py-20 md:py-28">
          <div className="container grid gap-10 lg:grid-cols-2">
            <div>
              <h2 id="first-conversation" className="text-3xl font-bold tracking-tight text-brand-navy">A useful first call starts with your priorities.</h2>
              <p className="mt-5 leading-relaxed text-brand-teal">You do not need a complete specification. Tell us what is happening, who it affects, and what a better result would look like. A short outline of your tools, constraints and timeline is enough to begin.</p>
              <p className="mt-4 leading-relaxed text-brand-teal">Please keep passwords, access keys and customer data out of the enquiry form. If the work needs system access, we agree the permissions and a secure way to provide it separately.</p>
              <TrackedLink to="/contact" eventSource="services-first-call" className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-navy px-6 py-3 font-bold text-brand-off-white">Request a free consultation <ArrowRight className="h-4 w-4" aria-hidden="true" /></TrackedLink>
            </div>
            <aside className="rounded-3xl bg-brand-mint/50 p-6 md:p-8">
              <h3 className="text-2xl font-bold text-brand-navy">See how the work connects.</h3>
              <p className="mt-4 leading-relaxed text-brand-teal">Our fintech case study covers cloud costs, infrastructure and release delivery in one engagement. Use it to explore the decisions involved and the questions to ask about your own platform.</p>
              <TrackedLink to="/case-studies/fintech-aws-cost-reduction" eventName="Case Study Click" eventSource="services-case-study" className="mt-6 inline-flex items-center gap-2 font-bold text-brand-navy underline underline-offset-4">Read the fintech case study <ArrowRight className="h-4 w-4" aria-hidden="true" /></TrackedLink>
            </aside>
          </div>
        </section>
        <CloudOperationsCard source="services" />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
