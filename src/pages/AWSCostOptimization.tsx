import { ArrowRightIcon as ArrowRight, CheckIcon as Check, CurrencyDollarIcon as CircleDollarSign, ClockIcon as Clock3, CloudIcon as CloudCog, DatabaseIcon as Database, EyeIcon as Eye, FileTextIcon as FileCheck2, GaugeIcon as Gauge, ListChecksIcon as ListChecks, TreeStructureIcon as Network, ShieldCheckIcon as ShieldCheck, UsersIcon as Users } from "@phosphor-icons/react";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import SEO from "@/components/SEO";
import TrackedLink from "@/components/TrackedLink";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo";
import { STARTING_PROJECTS } from "@/lib/starting-projects";

const [awsReview] = STARTING_PROJECTS;

const reviewAreas = [
  {
    icon: CircleDollarSign,
    title: "Cost visibility",
    description:
      "Accounts, services, regions, environments, tags, commitments, and unallocated spend.",
  },
  {
    icon: CloudCog,
    title: "EC2 and compute",
    description:
      "Idle capacity, rightsizing, schedules, autoscaling, Graviton fit, and Spot opportunities.",
  },
  {
    icon: Database,
    title: "RDS, EBS, and S3",
    description:
      "Database sizing, storage types, IOPS, snapshots, retention, and lifecycle policies.",
  },
  {
    icon: Network,
    title: "Network and architecture",
    description:
      "NAT Gateways, data transfer, load balancers, cross-zone traffic, and avoidable movement.",
  },
  {
    icon: Gauge,
    title: "EKS and containers",
    description:
      "Pod requests, node utilisation, autoscaling behaviour, and workload efficiency.",
  },
  {
    icon: ShieldCheck,
    title: "Cost guardrails",
    description:
      "Budgets, anomaly alerts, ownership, Infrastructure as Code controls, and review cadence.",
  },
];

const deliverables = [
  "Cost baseline mapped to accounts, workloads, environments, and owners",
  "Prioritized savings opportunities with estimated costs, implementation effort, and reliability checks",
  "EC2, EBS, RDS, S3, EKS, and network findings relevant to your environment",
  "30/60/90-day implementation roadmap with quick wins clearly separated",
  "Commitment coverage review after waste and rightsizing opportunities",
  "Budget, anomaly, tagging, and ownership guardrails with a plan to measure savings",
];

const process = [
  {
    step: "01",
    title: "Confirm fit and scope",
    description:
      "A short founder-led call confirms the accounts, cost pressure, engineering constraints, and the decision the audit needs to support.",
  },
  {
    step: "02",
    title: "Review your AWS environment",
    description:
      "We agree the minimum billing, utilization, configuration, and architecture context needed. The audit does not require write access.",
  },
  {
    step: "03",
    title: "Verify the opportunities",
    description:
      "We check each recommendation against resource usage, application performance, and recovery requirements.",
  },
  {
    step: "04",
    title: "Walk through your savings plan",
    description:
      "Your team receives a prioritized list of savings opportunities, a 30/60/90-day roadmap, and a walkthrough of the recommended changes.",
  },
];

const fitSignals = [
  "AWS spend is rising faster than product or customer growth",
  "Engineering sees recommendations but lacks time to validate risk",
  "Multiple accounts, teams, tags, or commitments obscure ownership",
  "Leadership needs a clear estimate of potential savings and the work involved",
];

const accessPrinciples = [
  {
    icon: Eye,
    title: "Read-only by default",
    description:
      "We review billing, resource usage, and configuration without changing production resources.",
  },
  {
    icon: ShieldCheck,
    title: "Minimum necessary access",
    description:
      "The access plan is agreed before discovery and scoped to the accounts and services included in the audit. We do not request root credentials.",
  },
  {
    icon: Users,
    title: "Your team keeps control",
    description:
      "No recommendation is implemented during the audit. Changes require a separate approval and rollout plan.",
  },
];

const faqs = [
  {
    question: "Does the US$500 review cover our entire AWS account?",
    answer:
      `The ${awsReview.name} covers one agreed workload in one account and region, with up to 20 resources. It is a good starting point when you need cost, access and reliability findings for that workload. Reviewing other workloads, multiple accounts or a wider set of cost decisions needs a separate scope and price.`,
  },
  {
    question: "Is the AWS Cost Optimization Audit free?",
    answer:
      `The initial fit call is free. For one workload, the ${awsReview.name} costs ${awsReview.price} and covers costs, access and reliability within the scope shown above. A broader cost audit is quoted separately based on the accounts, services and decisions involved.`,
  },
  {
    question: "How much can the audit save?",
    answer:
      "Savings depend on workload shape, existing commitments, architecture, and how actively the environment has already been optimized. We estimate each opportunity only after reviewing the supporting usage and risk data.",
  },
  {
    question: "Are estimated savings the same as a lower AWS invoice?",
    answer:
      "No. Each estimate states its billing basis, usage window, and commitment assumptions. Reducing covered usage can release capacity without reducing an existing commitment payment. After an approved implementation, compare actual costs and workload volume over agreed periods to establish the realized result.",
  },
  {
    question: "Will you need access to our production account?",
    answer:
      "The review can begin with read-only billing, configuration, and utilization data. We agree the minimum access required before work starts and do not make production changes without approval.",
  },
  {
    question: "How long does the audit take?",
    answer:
      "A focused audit typically takes 3–7 business days after the required access and context are available. Larger multi-account estates are scoped separately before work begins.",
  },
  {
    question: "What happens after the audit?",
    answer:
      "Your team can implement the roadmap independently, or Anrotex can provide a separate implementation engagement covering Infrastructure as Code, autoscaling, observability, and cost guardrails.",
  },
];

export default function AwsCostOptimization() {
  return (
    <>
      <SEO
        title="AWS Cost Optimization Audit | Anrotex"
        description="Find AWS cost savings with a read-only audit of compute, storage, and network usage. Get estimated savings and a practical 30/60/90-day implementation plan."
        path="/aws-cost-optimization"
        structuredData={[
          serviceSchema({
            name: "AWS Cost Optimization Audit",
            description:
              "A fixed-scope AWS cost audit for engineering teams that need verified savings opportunities and a practical implementation roadmap without sacrificing reliability.",
            path: "/aws-cost-optimization",
            serviceType: "AWS cost optimization audit",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "AWS Cost Optimization", path: "/aws-cost-optimization" },
          ]),
        ]}
      />
      <Navbar />

      <main id="main-content" tabIndex={-1} className="bg-brand-off-white text-brand-navy">
        <section className="service-hero relative overflow-hidden px-6 pb-24 pt-36 md:pb-28 md:pt-44">
          <div className="pointer-events-none absolute -right-40 top-16 h-[34rem] w-[34rem] rounded-full bg-brand-stone/70" />
          <div className="pointer-events-none absolute -left-28 bottom-0 h-64 w-64 rounded-full bg-brand-mint/60" />
          <div className="container relative grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-20">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
                Fixed-scope AWS Cost Optimization Audit
              </p>
              <h1 className="mt-5 max-w-4xl text-5xl font-bold leading-[1] tracking-[-0.055em] sm:text-6xl lg:text-7xl">
                Find the AWS waste worth fixing—and leave with a plan.
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-relaxed text-brand-teal md:text-xl">
                Find where your AWS budget is going, which changes could lower
                costs, and how to put them into action over 30, 60, and 90 days.
                Focused audits typically take 3–7 business days once the agreed
                access and workload context are ready.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <TrackedLink
                  to="/contact?focus=aws-audit"
                  eventSource="aws-audit-hero"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-navy px-7 py-4 font-bold text-brand-off-white transition hover:-translate-y-0.5 hover:bg-brand-teal"
                >
                  Request the audit
                  <ArrowRight className="h-4 w-4" />
                </TrackedLink>
                <TrackedLink
                  to="/blog/reduce-aws-costs#why-bill-increased"
                  eventName="Article Click"
                  eventSource="aws-audit-hero"
                  className="inline-flex items-center justify-center rounded-full border border-brand-navy/15 px-7 py-4 font-bold text-brand-navy transition hover:bg-brand-stone"
                >
                  Find why your AWS bill grew
                </TrackedLink>
              </div>
              <p className="mt-5 text-sm font-semibold text-brand-navy/60">
                Free fit call · Fixed-scope proposal · Read-only discovery
              </p>
              <p className="mt-5 max-w-xl leading-relaxed text-brand-navy">
                Reviewing one workload? <TrackedLink to={`#${awsReview.focus}`} eventSource="aws-audit-review-intro" className="font-semibold underline underline-offset-4">See the {awsReview.price} {awsReview.name}</TrackedLink> for costs, access and reliability.
              </p>
              <p className="mt-6 max-w-xl leading-relaxed text-brand-teal">
                Preparing your own review? <TrackedLink to="/blog/reduce-aws-costs#worksheet" eventName="Article Click" eventSource="aws-audit-worksheet" className="font-semibold text-brand-navy underline underline-offset-4">Get the free cost-review worksheet</TrackedLink> to record your baseline, compare a proposed change and measure the result.
              </p>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 rotate-3 rounded-xl bg-brand-yellow" />
              <div className="relative rounded-xl bg-brand-navy p-7 text-brand-off-white shadow-lift md:p-9">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-mint">
                  The audit at a glance
                </p>
                <h2 className="mt-4 text-3xl font-bold">
                  Know what to change, why, and how to verify it.
                </h2>
                <div className="mt-7 space-y-4">
                  {[
                    "3–7 business day assessment",
                    "Read-only billing and utilization review",
                    "Prioritized savings opportunities",
                    "30/60/90-day implementation roadmap",
                  ].map((item) => (
                    <p
                      key={item}
                      className="flex items-center gap-3 border-b border-brand-mint/15 pb-4 font-semibold text-brand-stone last:border-0 last:pb-0"
                    >
                      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-yellow text-brand-navy">
                        <Check className="h-4 w-4" />
                      </span>
                      {item}
                    </p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id={awsReview.focus} aria-labelledby="aws-review-heading" className="scroll-mt-28 bg-brand-mint px-6 py-16 md:py-20">
          <div className="container grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            <div>
              <p className="text-sm font-bold text-brand-navy">Start with one workload</p>
              <h2 id="aws-review-heading" className="mt-4 text-3xl font-bold tracking-tight text-brand-navy md:text-4xl">{awsReview.name}</h2>
              <p className="mt-5 text-3xl font-bold text-brand-navy">{awsReview.price}<span className="ml-2 text-base font-normal">one-time fee</span></p>
              <p className="mt-3 font-semibold text-brand-navy">{awsReview.days} business days after scope, access and inputs are agreed.</p>
              <p className="mt-5 leading-relaxed text-brand-navy">{awsReview.scope}</p>
              <p className="mt-4 leading-relaxed text-brand-navy">For a broader cost audit across workloads or accounts, we agree a separate scope and price.</p>
              <TrackedLink to={`/contact?focus=${awsReview.focus}`} eventSource="aws-audit-review-enquiry" className="mt-7 inline-flex items-center gap-2 rounded-full bg-brand-navy px-6 py-3.5 font-bold text-brand-off-white transition hover:bg-brand-teal">
                {awsReview.action}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </TrackedLink>
            </div>
            <div className="rounded-3xl border border-brand-navy/15 bg-brand-off-white p-6 md:p-8">
              <h3 className="text-xl font-bold text-brand-navy">What you receive</h3>
              <ul className="mt-4 space-y-3">
                {awsReview.deliverables.map((deliverable) => (
                  <li key={deliverable} className="flex gap-3 leading-relaxed text-brand-navy"><Check className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" /><span>{deliverable}</span></li>
                ))}
              </ul>
              <h3 className="mt-6 font-bold text-brand-navy">What we need from you</h3>
              <p className="mt-2 leading-relaxed text-brand-navy">{awsReview.inputs}</p>
              <h3 className="mt-6 font-bold text-brand-navy">Outside this review</h3>
              <p className="mt-2 leading-relaxed text-brand-navy">{awsReview.exclusions}</p>
              <TrackedLink to="/aws-review-preview" eventName="Service Click" eventSource="aws-review-deliverable-preview" className="mt-6 block font-semibold text-brand-navy underline underline-offset-4">Preview the findings and action plan</TrackedLink>
              <TrackedLink to="/blog/fixed-price-aws-cost-audit" eventName="Article Click" eventSource="aws-review-buyer-guide" className="mt-4 block font-semibold text-brand-navy underline underline-offset-4">What to check before buying a fixed-price AWS audit</TrackedLink>
              <TrackedLink to={`/services#${awsReview.focus}`} eventName="Service Click" eventSource="aws-audit-review-scope" className="mt-6 inline-flex items-center gap-2 font-semibold text-brand-navy underline underline-offset-4">See the full scope and pricing terms<ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /></TrackedLink>
            </div>
          </div>
          <p className="container mt-6 text-sm leading-relaxed text-brand-navy">Prices are in US dollars. Applicable taxes and cloud usage are additional. We confirm fit and agree the scope in writing before work starts.</p>
        </section>

        <section aria-labelledby="choose-aws-review" className="border-y border-brand-navy/10 bg-brand-stone px-6 py-14">
          <div className="container">
            <h2 id="choose-aws-review" className="text-3xl font-bold">Which AWS review fits your team?</h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              <article>
                <h3 className="text-xl font-bold">One workload needs a clear action plan</h3>
                <p className="mt-3 leading-relaxed text-brand-teal">Choose the {awsReview.price} infrastructure review for up to 20 agreed resources in one account and region. It covers cost, access and reliability, with findings and a walkthrough in {awsReview.days} business days after the agreed inputs are ready.</p>
                <TrackedLink to="/aws-review-preview" eventName="Service Click" eventSource="aws-review-choice-preview" className="mt-4 inline-block font-bold underline underline-offset-4">See what the review delivers</TrackedLink>
              </article>
              <article>
                <h3 className="text-xl font-bold">Your cost questions span more workloads or accounts</h3>
                <p className="mt-3 leading-relaxed text-brand-teal">Choose a broader cost audit when you need to compare spending across teams, investigate shared costs or assess commitments across a larger environment. We agree the accounts, decisions, delivery date and fixed price before starting.</p>
                <TrackedLink to="/contact?focus=aws-audit" eventSource="aws-broader-audit-choice" className="mt-4 inline-block font-bold underline underline-offset-4">Discuss a broader AWS cost audit</TrackedLink>
              </article>
            </div>
            <p className="mt-7 text-sm leading-relaxed text-brand-teal">Both reviews provide recommendations. Your team can make the changes, or we can agree a separate implementation project.</p>
          </div>
        </section>

        <section id="sample-finding" className="scroll-mt-28 bg-brand-stone px-6 py-24 md:py-32">
          <div className="container grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">EC2 cost optimization</p>
              <h2 className="mt-4 text-4xl font-bold leading-tight tracking-[-0.04em] md:text-5xl">See how a smaller instance could reduce costs.</h2>
              <p className="mt-6 text-lg leading-relaxed text-brand-teal">
                Compare instance sizes, estimate the monthly difference, and
                check performance before changing your production setup.
              </p>
              <TrackedLink to="/blog/reduce-aws-costs#rightsizing-example" eventName="Article Click" eventSource="aws-audit-sample" className="mt-7 inline-flex items-center gap-2 font-bold underline underline-offset-4">
                Follow the worked EC2 example <ArrowRight className="h-4 w-4 shrink-0" />
              </TrackedLink>
            </div>
            <article className="rounded-xl border border-brand-navy/10 bg-brand-off-white p-7 md:p-9">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-teal">EC2 rightsizing example</p>
              <h3 className="mt-4 text-2xl font-bold">Test a smaller EC2 size while retaining three replicas</h3>
              <dl className="mt-7 space-y-5 text-sm leading-relaxed">
                <div><dt className="font-bold">Current resource usage</dt><dd className="mt-1 text-brand-teal">Consider three 4-vCPU, 8-GiB instances whose highest five-minute CPU reading is 30% and memory usage reaches 2.5 GiB over 28 days. A 2-vCPU, 4-GiB instance could be worth testing under peak traffic and failover conditions.</dd></div>
                <div><dt className="font-bold">Potential monthly savings</dt><dd className="mt-1 text-brand-teal">Using example rates of $0.20 and $0.12 per hour, three replicas running 730 hours would cost $438.00 and $262.80 respectively—a difference of $175.20 per month in compute charges. Use your own AWS rates and check existing commitments. Storage, transfer, support, tax, and testing costs are additional.</dd></div>
                <div><dt className="font-bold">What to check before switching</dt><dd className="mt-1 text-brand-teal">Check memory headroom, network and disk limits, peak latency, error rates, and recovery capacity. Keep the previous configuration ready in case you need to roll back.</dd></div>
                <div><dt className="font-bold">How to confirm the savings</dt><dd className="mt-1 text-brand-teal">Roll out gradually after performance tests pass. Compare costs and workload volume before and after the change, including any extra spend on other services.</dd></div>
              </dl>
            </article>
          </div>
          <div className="container mt-14 grid gap-5 md:grid-cols-3">
            {[
              { title: "Estimate your savings", description: "See the potential savings at your usage levels and AWS rates, accounting for existing commitments and avoiding double-counted savings." },
              { title: "Make the change", description: "Give your engineers a clear testing, rollout, and rollback plan. They can implement the changes themselves or arrange delivery support with Anrotex." },
              { title: "Track the result", description: "Compare costs for the same workloads before and after the change. See how recurring savings, commitment payments, and implementation costs affect your bill." },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-brand-navy/10 p-6">
                <h3 className="text-xl font-bold">{item.title}</h3>
                <p className="mt-3 leading-relaxed text-brand-teal">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="px-6 py-24 md:py-32">
          <div className="container">
            <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
                  What we inspect
                </p>
                <h2 className="mt-4 text-4xl font-bold leading-tight tracking-[-0.04em] md:text-6xl">
                  The cost drivers behind the bill.
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-brand-teal">
                  The review follows spend from the bill into the infrastructure
                  and application decisions creating it.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {reviewAreas.map((area) => (
                  <article
                    key={area.title}
                    className="rounded-xl border border-brand-navy/10 bg-brand-stone/45 p-6"
                  >
                    <area.icon className="h-6 w-6 text-brand-teal" />
                    <h3 className="mt-6 text-2xl font-bold">{area.title}</h3>
                    <p className="mt-3 leading-relaxed text-brand-teal">
                      {area.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-brand-stone px-6 py-24 md:py-32">
          <div className="container grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
                When this audit is useful
              </p>
              <h2 className="mt-4 text-4xl font-bold leading-tight tracking-[-0.04em] md:text-6xl">
                Built for a real cost decision.
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-brand-teal">
                The audit helps leadership understand potential savings and
                gives engineers a practical plan for reducing costs while
                protecting reliability.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {fitSignals.map((signal) => (
                <p
                  key={signal}
                  className="flex items-start gap-3 rounded-xl bg-brand-off-white p-6 font-semibold leading-relaxed"
                >
                  <ListChecks className="mt-0.5 h-5 w-5 shrink-0 text-brand-teal" />
                  {signal}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-brand-navy px-6 py-24 text-brand-off-white md:py-32">
          <div className="container grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-mint">
                What you receive
              </p>
              <h2 className="mt-4 text-4xl font-bold leading-tight tracking-[-0.04em] md:text-6xl">
                A plan your engineers can actually execute.
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-stone">
                Understand why each change is recommended, what it could save,
                and which performance and reliability checks it needs.
              </p>
            </div>
            <div className="space-y-3">
              {deliverables.map((item) => (
                <p
                  key={item}
                  className="flex items-start gap-4 rounded-2xl border border-brand-mint/15 bg-brand-off-white/[0.05] p-5 font-semibold text-brand-stone"
                >
                  <FileCheck2 className="mt-0.5 h-5 w-5 shrink-0 text-brand-yellow" />
                  {item}
                </p>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-24 md:py-32">
          <div className="container">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
                How the engagement works
              </p>
              <h2 className="mt-4 text-4xl font-bold leading-tight tracking-[-0.04em] md:text-6xl">
                Savings without reckless changes.
              </h2>
            </div>
            <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {process.map((item) => (
                <article
                  key={item.step}
                  className="rounded-xl border border-brand-navy/10 bg-brand-stone/45 p-7"
                >
                  <p className="text-sm font-bold text-brand-teal">{item.step}</p>
                  <h3 className="mt-10 text-2xl font-bold">{item.title}</h3>
                  <p className="mt-4 leading-relaxed text-brand-teal">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="border-y border-brand-navy/10 bg-brand-off-white px-6 py-24 md:py-32">
          <div className="container">
            <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-teal">
                  Access and change control
                </p>
                <h2 className="mt-4 text-4xl font-bold leading-tight tracking-[-0.04em] md:text-6xl">
                  Your team stays in control.
                </h2>
                <p className="mt-6 text-lg leading-relaxed text-brand-teal">
                  We agree the accounts, services, reporting period, and
                  deliverables before discovery. Your team controls access
                  throughout the review.
                </p>
              </div>
              <div className="grid gap-4 md:grid-cols-3">
                {accessPrinciples.map((principle) => (
                  <article
                    key={principle.title}
                    className="rounded-xl border border-brand-navy/10 bg-brand-stone/45 p-6"
                  >
                    <principle.icon className="h-6 w-6 text-brand-teal" />
                    <h3 className="mt-7 text-xl font-bold">{principle.title}</h3>
                    <p className="mt-3 leading-relaxed text-brand-teal">
                      {principle.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
            <div className="mt-14 grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl bg-brand-stone/55 p-7">
                <h3 className="text-2xl font-bold">What to prepare</h3>
                <ul className="mt-5 list-disc space-y-3 pl-5 leading-relaxed text-brand-teal">
                  <li>The in-scope accounts, regions, services, and workload owners.</li>
                  <li>Billing history, ideally three complete months, plus existing Savings Plans and reservations.</li>
                  <li>Representative utilization data, including memory where needed, and known peak or batch periods.</li>
                  <li>Performance targets, recovery requirements, maintenance windows, and planned migrations.</li>
                </ul>
                <p className="mt-5 leading-relaxed text-brand-teal">We can work with read-only access or reports you share. If more data is needed to assess a recommendation, we will explain what to collect and why.</p>
              </div>
              <div className="rounded-2xl bg-brand-stone/55 p-7">
                <h3 className="text-2xl font-bold">Implementation and ongoing support</h3>
                <p className="mt-5 leading-relaxed text-brand-teal">The audit gives you a cost breakdown, prioritized recommendations, a plan for tracking savings, and a walkthrough with your team.</p>
                <p className="mt-4 leading-relaxed text-brand-teal">Production changes, commitment purchases, application rewrites, ongoing incident support, and post-implementation measurement are scoped separately. Accounts or services added later may change the proposal and timeline.</p>
                <p className="mt-4 leading-relaxed text-brand-teal">Your engineers can implement the roadmap independently. If you need delivery support, we agree the changes, access, validation period, and handover before work begins.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-brand-yellow px-6 py-20">
          <div className="container grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em]">
                Client results
              </p>
              <h2 className="mt-4 max-w-4xl text-4xl font-bold leading-tight tracking-[-0.04em] md:text-5xl">
                42% lower AWS spend and 3× faster releases for a growing
                fintech platform.
              </h2>
              <p className="mt-5 max-w-3xl text-lg leading-relaxed text-brand-navy/75">
                See the cost, infrastructure, and delivery changes behind the
                result in the fintech case study.
              </p>
            </div>
            <TrackedLink
              to="/case-studies/fintech-aws-cost-reduction"
              eventName="Case Study Click"
              eventSource="aws-audit-proof"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-navy px-7 py-4 font-bold text-brand-off-white transition hover:-translate-y-0.5 hover:bg-brand-teal"
            >
              Read the case study
              <ArrowRight className="h-4 w-4" />
            </TrackedLink>
          </div>
        </section>

        <section className="bg-brand-mint px-6 py-24 md:py-32">
          <div className="container grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em]">
                Questions before access
              </p>
              <h2 className="mt-4 text-4xl font-bold leading-tight tracking-[-0.04em] md:text-6xl">
                AWS cost review FAQs.
              </h2>
            </div>
            <div className="space-y-3">
              {faqs.map((faq, index) => (
                <details
                  key={faq.question}
                  open={index === 0}
                  className="overflow-hidden rounded-2xl bg-brand-off-white"
                >
                  <summary className="cursor-pointer px-6 py-5 text-lg font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-teal">
                    {faq.question}
                  </summary>
                  <p className="px-6 pb-6 leading-relaxed text-brand-teal">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="px-6 py-24 text-center md:py-32">
          <div className="container max-w-4xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-yellow">
              <Clock3 className="h-8 w-8" />
            </div>
            <h2 className="mt-7 text-4xl font-bold leading-tight tracking-[-0.04em] md:text-6xl">
              Give your team a clear plan to reduce AWS costs.
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-brand-teal">
              Start with a free fit call. If the audit is right for your
              environment, you receive a fixed-scope proposal before any access
              is requested.
            </p>
            <TrackedLink
              to="/contact?focus=aws-audit"
              eventSource="aws-audit-bottom"
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-brand-navy px-7 py-4 font-bold text-brand-off-white transition hover:-translate-y-0.5 hover:bg-brand-teal"
            >
              Request the AWS audit
              <ArrowRight className="h-4 w-4" />
            </TrackedLink>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
