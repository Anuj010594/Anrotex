import { ArrowRightIcon as ArrowRight, CheckIcon as Check, GitBranchIcon as GitBranch, ShieldCheckIcon as ShieldCheck } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import CloudOperationsCard from "@/components/CloudOperationsCard";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import TrackedLink from "@/components/TrackedLink";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo";
import { STARTING_PROJECTS } from "@/lib/starting-projects";

const [, pipelineSetup] = STARTING_PROJECTS;

const description =
  `CI/CD setup for one app, with build checks, AWS staging deployment and rollback testing. ${pipelineSetup.price} fixed scope, with documentation and handover.`;

const deliverables = [
  ["Pipeline assessment", "A map of build times, manual steps, release failures, and access risks, with a prioritized improvement plan."],
  ["Version-controlled workflows", "Build, test, and deployment configuration in your repositories, with reusable steps where they reduce maintenance."],
  ["Release controls", "Agreed quality checks, environment approvals, and artifact promotion so the team knows what is being released."],
  ["Rollback procedures", "Documented recovery steps that account for application versions, configuration, and database compatibility."],
  ["Access and secrets review", "A review of runner access, credentials, and deployment permissions, with changes scoped to your environment."],
  ["Documentation and handover", "Runbooks, troubleshooting guidance, and a walkthrough so your engineers can operate and change the pipeline."],
];

const tools = [
  ["GitHub Actions", "Review workflow triggers, job dependencies, build caching, runners, and environment controls. Keep checks and deployment permissions appropriate to each repository."],
  ["GitLab CI/CD", "Improve pipeline stages, reusable jobs, artifacts, runners, and environment promotion. Make the path from a merge request to a production release explicit."],
  ["Jenkins", "Review Jenkinsfiles, agents, shared libraries, and credentials. Reduce fragile manual steps and document the parts your team needs to maintain."],
];

const process = [
  ["Assess the current release", "Walk through a representative change from commit to production. Review pipeline runs, deployment history, dependencies, and the incidents that matter to your team."],
  ["Agree the scope", "Rank changes by impact and risk. Define the repositories, environments, access, deliverables, and acceptance checks before implementation."],
  ["Implement and validate", "Make changes in small steps. Exercise the proposed release and recovery path in an agreed test environment before a controlled production rollout."],
  ["Measure and hand over", "Compare the agreed measures with the baseline, explain the remaining tradeoffs, and leave the configuration and runbooks with your engineers."],
];

const faqs = [
  ["What does CI/CD consulting include?", "We review how your team builds, tests and releases an application, then agree the changes needed. The work can include pipeline configuration, deployment checks, access controls, recovery steps and handover. The fixed-price setup below is a focused starting point for one application in an existing AWS staging environment."],
  ["Does the US$1,500 setup include production deployment?", "The fixed-price setup deploys to one existing AWS staging target. Production rollout, database migrations, new infrastructure and additional environments need a separate scope. We confirm the deployment target and the previous version that can safely be restored before starting."],
  ["Can you improve our existing CI/CD pipeline?", "Yes. We start with the current workflow and its bottlenecks. An engagement can focus on slow builds, unreliable releases, manual approvals, or rollback readiness without requiring a tool migration."],
  ["What access do you need?", "An assessment starts with relevant pipeline configuration, run history, and architecture context. We agree the minimum repository, runner, and environment permissions needed before implementation. Production changes follow an agreed rollout plan."],
  ["How do you handle rollbacks and database changes?", "We review application and database compatibility together. A previous application artifact is only useful if it still works with the current schema and configuration. The recovery plan can include a rollback, a forward fix, or a staged migration, depending on the workload."],
  ["How long does an engagement take, and what does it cost?", `The ${pipelineSetup.name} is ${pipelineSetup.price} for one application, one repository and one CI platform deploying to an existing AWS staging environment. It takes ${pipelineSetup.days} business days after the scope is agreed and required inputs and access are ready. Applicable taxes, cloud and CI usage, and third-party licenses are additional. Wider changes are quoted separately. The initial consultation is free.`],
  ["Will our team own the pipeline afterwards?", "Yes. The agreed configuration and documentation stay with your team. Handover covers normal releases, common failures, and the recovery steps included in the engagement. Ongoing support can be scoped separately."],
];

export default function CICDAutomation() {
  return (
    <>
      <SEO
        title="CI/CD Automation Services & Pipeline Consulting | Anrotex"
        description={description}
        path="/ci-cd-automation"
        structuredData={[
          serviceSchema({ name: "CI/CD Automation Services", description, path: "/ci-cd-automation", serviceType: "CI/CD pipeline consulting and implementation" }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "CI/CD Automation", path: "/ci-cd-automation" },
          ]),
        ]}
      />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="bg-brand-off-white text-brand-navy">
        <section className="service-hero px-6 pb-20 pt-32 md:pb-24 md:pt-40">
          <div className="mx-auto max-w-6xl">
            <nav aria-label="Breadcrumb" className="flex flex-wrap gap-2 text-sm font-semibold text-brand-teal">
              <Link to="/">Home</Link><span aria-hidden="true">/</span>
              <Link to="/services">Services</Link><span aria-hidden="true">/</span>
              <span aria-current="page">CI/CD automation</span>
            </nav>
            <div className="mt-12 grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">Founder-led pipeline consulting</p>
                <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                  CI/CD automation and pipeline setup.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-brand-teal">
                  Build or improve GitHub Actions, GitLab CI/CD, and Jenkins pipelines with Anrotex. We help engineering teams remove manual release steps, make failures easier to diagnose, and establish a recovery path they can use.
                </p>
                <div className="mt-8 flex flex-wrap gap-4">
                  <TrackedLink to="/contact?focus=cicd" eventSource="cicd-hero" className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-navy px-6 py-4 font-bold text-brand-off-white transition hover:bg-brand-teal">
                    Discuss your pipeline <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </TrackedLink>
                  <a href="#cicd-setup" className="inline-flex items-center rounded-full border border-brand-navy/20 px-6 py-4 font-bold transition hover:bg-brand-stone">See the {pipelineSetup.price} pipeline setup</a>
                </div>
                <p className="mt-5 text-sm text-brand-teal">Free initial consultation · Scope agreed before implementation</p>
              </div>
              <aside className="rounded-xl bg-brand-navy p-7 text-brand-off-white md:p-9" aria-label="A release path your team can operate">
                <GitBranch className="h-8 w-8 text-brand-yellow" aria-hidden="true" />
                <h2 className="mt-6 text-2xl font-bold">A release path your team can operate.</h2>
                <ol className="mt-6 space-y-5">
                  {[
                    ["Build & test", "Find failures before a release reaches users."],
                    ["Promote & deploy", "Know which artifact is moving into each environment."],
                    ["Verify & recover", "Check the outcome and prepare the next action."],
                  ].map(([title, text], index) => (
                    <li key={title} className="flex gap-4 border-t border-brand-mint/20 pt-5">
                      <span className="text-sm font-bold text-brand-yellow">0{index + 1}</span>
                      <div><p className="font-bold">{title}</p><p className="mt-1 text-sm leading-relaxed text-brand-stone">{text}</p></div>
                    </li>
                  ))}
                </ol>
              </aside>
            </div>
          </div>
        </section>

        <section id="cicd-setup" aria-labelledby="pipeline-setup-heading" className="scroll-mt-24 px-6 pb-20 md:pb-24">
          <div className="mx-auto grid max-w-6xl gap-10 rounded-xl border border-brand-navy/10 bg-brand-mint/50 p-6 md:p-10 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-navy">Start with one application</p>
              <h2 id="pipeline-setup-heading" className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">{pipelineSetup.name}</h2>
              <p className="mt-5 text-3xl font-bold">{pipelineSetup.price}<span className="ml-2 text-sm font-normal">one-time fee</span></p>
              <p className="mt-2 font-semibold text-brand-navy">{pipelineSetup.days} business days after agreed access and inputs</p>
              <p className="mt-5 leading-relaxed text-brand-navy">{pipelineSetup.scope}</p>
              <p className="mt-4 leading-relaxed text-brand-navy">We set up the workflow to build your application, run its existing tests and deploy to staging. You receive deployment health checks, notifications, a test of restoring a compatible previous version, operating instructions and a 60-minute handover.</p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <TrackedLink to={`/contact?focus=${pipelineSetup.focus}`} eventSource="cicd-setup-enquiry" className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-6 py-3.5 text-sm font-bold text-brand-off-white transition hover:bg-brand-teal">
                  {pipelineSetup.action}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </TrackedLink>
                <TrackedLink to={`/services#${pipelineSetup.focus}`} eventName="Service Click" eventSource="cicd-setup-scope" className="font-semibold underline underline-offset-4">Full scope and pricing terms</TrackedLink>
              </div>
              <p className="mt-6 leading-relaxed">See a failed Lambda release switch back in our 72-second walkthrough, using a local test with simulated AWS responses. <TrackedLink to="/blog/aws-lambda-rollback-github-actions#watch-rollback" eventName="Article Click" eventSource="cicd-setup-rollback-guide" className="font-semibold underline underline-offset-4">Watch the rollback walkthrough</TrackedLink>.</p>
            </div>
            <div>
              <h3 className="text-xl font-bold">What we need before starting</h3>
              <p className="mt-4 leading-relaxed text-brand-navy">{pipelineSetup.inputs}</p>
              <h3 className="mt-7 text-xl font-bold">What we check before handover</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-brand-navy">
                <li>An agreed commit builds, passes the existing tests and deploys to staging.</li>
                <li>The deployed application passes the agreed health checks.</li>
                <li>A compatible previous version can be restored, with recovery limits documented.</li>
              </ul>
              <h3 className="mt-7 text-xl font-bold">What needs a separate quote</h3>
              <p className="mt-4 leading-relaxed text-brand-navy">{pipelineSetup.exclusions}</p>
              <p className="mt-4 leading-relaxed text-brand-navy">Need a new AWS environment first? <TrackedLink to="/terraform-aws" eventName="Service Click" eventSource="cicd-needs-infrastructure" className="font-semibold underline underline-offset-4">Check whether the Terraform AWS Foundation fits your application.</TrackedLink></p>
              <p className="mt-7 border-t border-brand-navy/15 pt-5 text-sm leading-relaxed text-brand-navy">Prices are in US dollars. Applicable taxes, AWS and CI usage, and third-party licenses are additional. Delivery starts after the scope is agreed and required access and inputs are ready.</p>
            </div>
          </div>
        </section>

        <section className="border-y border-brand-navy/10 bg-brand-stone/50 px-6 py-16">
          <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:gap-16">
            <div><h2 className="text-3xl font-bold tracking-tight">When a pipeline review helps</h2><p className="mt-4 leading-relaxed text-brand-teal">For teams whose delivery process has become a source of delay or operational risk. We can improve an established platform or help put the first repeatable release process in place.</p></div>
            <ul className="space-y-4">
              {["Build queues and repeated work slow down feedback.", "Releases depend on manual steps or one engineer's knowledge.", "Staging and production follow different deployment paths.", "A failed release has no rehearsed recovery procedure."].map((item) => (
                <li key={item} className="flex gap-3 leading-relaxed"><Check className="mt-1 h-5 w-5 shrink-0 text-brand-teal" aria-hidden="true" />{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="deliverables" className="scroll-mt-24 px-6 py-20 md:py-24">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">From assessment to handover</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">What your team receives</h2>
            <p className="mt-5 max-w-3xl leading-relaxed text-brand-teal">We agree the deliverables for your repositories and environments before work starts. Depending on that scope, the engagement includes:</p>
            <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {deliverables.map(([title, text]) => (
                <article key={title} className="rounded-3xl border border-brand-navy/10 p-6"><h3 className="text-xl font-bold">{title}</h3><p className="mt-3 leading-relaxed text-brand-teal">{text}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-brand-mint/40 px-6 py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Work with the tools you already use</h2>
            <p className="mt-5 max-w-3xl leading-relaxed text-brand-navy">The right starting point is your current release path. A tool migration is a separate decision, based on the constraints it would solve.</p>
            <div className="mt-10 grid gap-8 md:grid-cols-3">
              {tools.map(([title, text]) => (
                <article key={title} className="border-t border-brand-navy/20 pt-6"><h3 className="text-xl font-bold">{title}</h3><p className="mt-3 leading-relaxed text-brand-navy">{text}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-20 md:py-24">
          <div className="mx-auto max-w-6xl">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">How the engagement works</h2>
            <ol className="mt-10 grid gap-8 md:grid-cols-2">
              {process.map(([title, text], index) => (
                <li key={title} className="flex gap-5"><span className="text-2xl font-bold text-brand-teal">0{index + 1}</span><div><h3 className="text-xl font-bold">{title}</h3><p className="mt-3 leading-relaxed text-brand-teal">{text}</p></div></li>
              ))}
            </ol>
            <div className="mt-12 flex gap-4 rounded-3xl bg-brand-stone/50 p-6 md:p-8">
              <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-brand-teal" aria-hidden="true" />
              <div><h3 className="text-xl font-bold">Agree how improvement will be measured</h3><p className="mt-3 leading-relaxed text-brand-teal">Use your own baseline: build duration, time spent waiting for a release, failed deployments, and recovery time. Validate the agreed changes against comparable runs and document what remains outside the engagement.</p></div>
            </div>
          </div>
        </section>

        <section className="border-y border-brand-navy/10 px-6 py-16">
          <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2">
            <article><p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">Related client work</p><h2 className="mt-4 text-2xl font-bold">Safer release flow for a fintech platform</h2><p className="mt-4 leading-relaxed text-brand-teal">See how blue-green delivery and Terraform helped a fintech platform improve its release process alongside its cloud infrastructure.</p><TrackedLink to="/case-studies/fintech-aws-cost-reduction" eventName="Case Study Click" eventSource="cicd-evidence" className="mt-5 inline-flex items-center gap-2 font-bold underline underline-offset-4">Read the fintech case study <ArrowRight className="h-4 w-4" aria-hidden="true" /></TrackedLink></article>
            <article><p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">Prepare your next release</p><h2 className="mt-4 text-2xl font-bold">Give your team a release checklist</h2><p className="mt-4 leading-relaxed text-brand-teal">Record the tested version, deployment checks, health limits and recovery steps with our free checklist. The guide also includes a downloadable GitHub Actions workflow and setup instructions.</p><TrackedLink to="/blog/cicd-best-practices#release-kit" eventName="Article Click" eventSource="cicd-guide" className="mt-5 inline-flex items-center gap-2 font-bold underline underline-offset-4">Get the release checklist <ArrowRight className="h-4 w-4" aria-hidden="true" /></TrackedLink></article>
          </div>
        </section>

        <section className="px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Questions before an engagement</h2>
            <div className="mt-8 divide-y divide-brand-navy/15">
              {faqs.map(([question, answer]) => (
                <details key={question} className="py-5"><summary className="cursor-pointer text-lg font-bold marker:text-brand-teal">{question}</summary><p className="mt-4 leading-relaxed text-brand-teal">{answer}</p></details>
              ))}
            </div>
          </div>
        </section>

        <CloudOperationsCard source="cicd" />
        <section className="bg-brand-navy px-6 py-20 text-brand-off-white">
          <div className="mx-auto max-w-4xl text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Make your next release easier to operate.</h2>
            <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-brand-stone">Tell us which tools you use, what slows releases down, and what your team needs to improve. We will help define a practical next step.</p>
            <TrackedLink to="/contact?focus=cicd" eventSource="cicd-footer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-yellow px-7 py-4 font-bold text-brand-navy transition hover:bg-brand-off-white">Discuss your CI/CD needs <ArrowRight className="h-4 w-4" aria-hidden="true" /></TrackedLink>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
