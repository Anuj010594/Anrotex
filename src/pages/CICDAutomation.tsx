import "./pipeline-example.css";
import ServiceHero from "@/components/ServiceHero";
import { ArrowRightIcon as ArrowRight, ShieldCheckIcon as ShieldCheck } from "@phosphor-icons/react";
import Navbar from "@/components/Navbar";
import CloudOperationsCard from "@/components/CloudOperationsCard";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import TrackedLink from "@/components/TrackedLink";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo";
import { STARTING_PROJECTS } from "@/lib/starting-projects";

const [, pipelineSetup] = STARTING_PROJECTS;

const description = "CI/CD pipeline setup for AWS, Azure and Google Cloud. Automate builds, tests and recovery. See the US$1,500 AWS staging project and handover.";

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
  ["Implement and validate", "Make changes in small steps. Test the release and recovery steps in staging. We plan a production rollout only if you ask for a separate quote."],
  ["Measure and hand over", "Compare the agreed measures with the baseline, explain the remaining tradeoffs, and leave the configuration and runbooks with your engineers."],
];

const faqs = [
  ["What does CI/CD consulting include?", "We review how your team builds, tests and releases an application, then agree the changes needed. The work can include pipeline configuration, deployment checks, access controls, recovery steps and handover. The fixed-price setup is a focused starting point for one application in an existing AWS staging environment."],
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
      <main id="main-content" tabIndex={-1} className="service-studio-page text-brand-navy">
        <ServiceHero service="cicd" />
        <section className="provider-context">
          <div className="service-studio-inner">
            <h2>Azure DevOps consulting and Google Cloud pipelines</h2>
            <p>For <TrackedLink to="/azure-consulting" eventName="Service Click" eventSource="cicd-azure">Microsoft Azure</TrackedLink>, we can use Azure Pipelines to test an App Service staging slot before it goes live. For <TrackedLink to="/google-cloud-consulting" eventName="Service Click" eventSource="cicd-google-cloud">Google Cloud</TrackedLink>, we can connect Cloud Build to Cloud Run and test how to return traffic to the previous revision. We quote these projects separately from the AWS setup below.</p>
          </div>
        </section>

        <section id="cicd-setup" aria-labelledby="pipeline-setup-heading" className="scroll-mt-24">
          <div className="max-w-6xl pipeline-offer">
            <div>
              <p className="section-kicker">One application · One repository</p>
              <h2 id="pipeline-setup-heading" className="text-3xl">{pipelineSetup.name}</h2>
              <p className="mt-5 text-3xl font-semibold">{pipelineSetup.price} <span className="text-base font-normal">one-time fee</span></p>
              <p className="mt-2 leading-relaxed">{pipelineSetup.days} business days once we agree on scope and have the access and information we need.</p>
              <p className="mt-5 leading-relaxed">We connect one CI platform to your existing AWS staging environment. Each release builds the app, runs your tests and checks that the deployed version works. Your team gets alerts, a rollback test, written instructions and a 60-minute walkthrough.</p>
              <p className="mt-4 leading-relaxed"><strong>What we need from you</strong></p>
              <p className="mt-1 leading-relaxed">{pipelineSetup.inputs}</p>
              <p className="mt-5 leading-relaxed"><strong>What changes the price?</strong> A second repository, a new environment or a rollout to production needs a separate quote. <a href="#pipeline-pricing" className="underline">See the full list</a>.</p>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <TrackedLink to={`/contact?focus=${pipelineSetup.focus}`} eventSource="cicd-setup-enquiry" className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-6 py-3.5 text-sm font-bold text-brand-off-white">
                  {pipelineSetup.action}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </TrackedLink>
                <a href="#pipeline-handover" className="font-semibold underline">Preview the handover</a>
              </div>
            </div>
            <figure>
              <video controls playsInline preload="none" width={1080} height={1350} poster="/media/lambda-rollback/rollback-poster.jpg"
                aria-label="Lambda rollback test with on-screen text and no audio" aria-describedby="pipeline-film">
                <source src="/media/lambda-rollback/rollback-walkthrough.mp4" type="video/mp4" />
                <a href="/media/lambda-rollback/rollback-walkthrough.mp4">Download the Lambda rollback video</a>
              </video>
              <figcaption id="pipeline-film">Watch a failed Lambda release return to version 7 in this 72-second video. The test runs locally with simulated AWS responses. <TrackedLink to="/blog/aws-lambda-rollback-github-actions#watch-rollback" eventName="Article Click" eventSource="cicd-setup-rollback-guide" className="underline">See the code and tests</TrackedLink>.</figcaption>
            </figure>
          </div>
        </section>

        <section aria-labelledby="pipeline-example" className="pipeline-example">
          <div className="max-w-6xl">
            <h2 id="pipeline-example" className="scroll-mt-28 text-3xl">What changes on release day?</h2>
            <p className="mt-4 max-w-3xl leading-relaxed">Here’s how a team that deploys by hand could release one application to AWS staging.</p>
            <ol className="pipeline-route" aria-label="Example staging pipeline">
              {[
                ["Build", "Create a package from the agreed commit and record its version."],
                ["Test", "Run your existing tests. A failed check stops the release here."],
                ["Deploy", "Send the same tested package to AWS staging."],
                ["Verify", "Check the version and run a request through the application."],
                ["Recover", "If the check fails, alert the team and follow the tested recovery steps."],
              ].map(([name, detail], index) => <li key={name}><span aria-hidden="true">0{index + 1}</span><b>{name}</b>{detail}</li>)}
            </ol>
            <div className="pipeline-compare">
              <div aria-hidden="true"><span>Step</span><span>Manual release</span><span>With the pipeline</span></div>
              {[
                ["Choose a version", "An engineer picks a build and checks which tests ran.", "The workflow records the commit and deploys the version that passed."],
                ["Check the release", "Someone opens the app and searches the logs.", "The pipeline checks the agreed health signals and sends the result to your team."],
                ["Handle a failure", "The team looks for a working build and decides how to restore it.", "The team has a tested way to restore a compatible version and check it again."],
              ].map(([step, before, after]) => <div key={step}>
                <strong>{step}</strong><span><b>Manual release</b>{before}</span><span><b>With the pipeline</b>{after}</span>
              </div>)}
            </div>
          </div>
        </section>

        <section id="pipeline-handover" aria-labelledby="handover-title" className="scroll-mt-24">
          <div className="max-w-6xl pipeline-handover">
            <div>
              <h2 id="handover-title" className="text-3xl">What your team keeps</h2>
              <p className="mt-5 leading-relaxed">You keep the workflow in your repository, a release checklist and recovery instructions for your application. During handover we run a release together and show your team where to find the results.</p>
              <p className="mt-4 leading-relaxed">Before we finish, we check an agreed version in staging, restore the previous compatible version and verify it again. We document when a rollback would be unsafe, such as after an incompatible database change.</p>
              <div className="mt-6 flex flex-wrap gap-x-6 gap-y-4">
                <TrackedLink to={`/contact?focus=${pipelineSetup.focus}`} eventSource="cicd-handover-enquiry" className="font-semibold underline">Discuss your staging pipeline</TrackedLink>
                <TrackedLink to="/blog/cicd-best-practices#release-kit" eventName="Article Click" eventSource="cicd-handover-checklist" className="font-semibold underline">See the release checklist</TrackedLink>
              </div>
            </div>
            <article className="pipeline-record" aria-labelledby="record-title">
              <p className="section-kicker">Sample handover · Lambda recovery test</p>
              <h3 id="record-title">Version 8 failed. Version 7 restored.</h3>
              <dl>
                <div><dt>Before release</dt><dd>Version 7 served requests. Version 8 passed its first health, write and read checks.</dd></div>
                <div><dt>What failed</dt><dd>After the switch to version 8, a request through the gateway returned HTTP 500.</dd></div>
                <div><dt>Recovery</dt><dd>The workflow switched back to version 7 and marked the release as failed.</dd></div>
                <div><dt>Verification</dt><dd>Four authenticated requests passed in a separate check. The service rejected an unsigned request.</dd></div>
              </dl>
              <p>From the <a href="#cicd-setup" className="underline">local test in the video</a>. Investigate the gateway failure before retrying version 8.</p>
            </article>
          </div>
        </section>

        <section id="pipeline-pricing" aria-labelledby="pricing-title" className="scroll-mt-24">
          <div className="max-w-6xl grid gap-8 md:grid-cols-2">
            <div>
              <h2 id="pricing-title" className="text-3xl">When do you need a separate quote?</h2>
              <p className="mt-5 leading-relaxed">For example, if your tests already run but you also want production deployments, we can quote for production approvals, checks and recovery separately.</p>
              <TrackedLink to="/contact?focus=cicd" eventSource="cicd-custom-quote" className="mt-5 inline-block font-semibold underline">Ask about a wider rollout</TrackedLink>
            </div>
            <div>
              <h3 className="text-xl">Outside the {pipelineSetup.price} setup</h3>
              <p className="mt-3 leading-relaxed">{pipelineSetup.exclusions}</p>
              <p className="mt-4 leading-relaxed">Need a new AWS environment first? <TrackedLink to="/terraform-aws" eventName="Service Click" eventSource="cicd-needs-infrastructure" className="underline">See the Terraform AWS Foundation</TrackedLink>.</p>
              <p className="mt-4 leading-relaxed">Applicable taxes, AWS and CI usage, and third-party licenses are additional. <TrackedLink to={`/services#${pipelineSetup.focus}`} eventName="Service Click" eventSource="cicd-setup-scope" className="underline">Full scope and pricing terms</TrackedLink>.</p>
            </div>
          </div>
        </section>

        <section id="deliverables" className="scroll-mt-24 px-6 py-20 md:py-24">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-teal">From assessment to handover</p>
            <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-4xl">CI/CD consulting for existing pipelines</h2>
            <p className="mt-5 max-w-3xl leading-relaxed text-brand-teal">If releases stall in a queue or only one engineer knows how to deploy, we can review the whole process. We agree a separate scope and price for this work.</p>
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
            <p className="mb-10 leading-relaxed text-brand-teal">Build passing but AWS refusing access? <TrackedLink to="/blog/github-actions-aws-oidc-trust-policy" eventName="Article Click" eventSource="cicd-service-oidc" className="font-semibold underline underline-offset-4">Check the GitHub Actions OIDC trust policy.</TrackedLink> The guide includes an identity check that does not deploy your application.</p>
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
