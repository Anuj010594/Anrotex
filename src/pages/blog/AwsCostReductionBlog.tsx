import { ArrowRightIcon as ArrowRight, DownloadSimpleIcon as Download } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import GuideExample from "@/components/GuideExample";
import InsightArticle from "@/components/InsightArticle";
import SEO from "@/components/SEO";
import TrackedLink from "@/components/TrackedLink";
import DownloadNotice from "@/components/DownloadNotice";
import { articleSchema, breadcrumbSchema, SITE_URL } from "@/lib/seo";
import { STARTING_PROJECTS } from "@/lib/starting-projects";

const image = `${SITE_URL}/images/og/aws-cost-worksheet.png`;
const imageAlt = "Three EC2 instances cost an estimated US$372.30 per month at the current size and US$186.15 at the smaller size. Test peak traffic and failover before switching.";
const [awsReview] = STARTING_PROJECTS;
const description = "Compare two EC2 sizes in a free AWS cost worksheet. See how three instances could cost US$186.15 less per month and what to test before resizing.";

function WorksheetDownloads() {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-x-7 gap-y-2">
      <TrackedLink
        to="/downloads/aws-cost-review-worksheet.xlsx"
        reloadDocument
        download="anrotex-aws-cost-review-worksheet.xlsx"
        eventSource="aws-guide-worksheet"
        className="studio-button"
      >
        Download free worksheet (.xlsx)
        <span><Download size={19} aria-hidden="true" /></span>
      </TrackedLink>
      <TrackedLink
        to="/downloads/aws-ec2-cost-review-example.xlsx"
        reloadDocument
        download="anrotex-ec2-cost-review-example.xlsx"
        eventSource="aws-guide-worksheet-example"
        className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-brand-navy underline underline-offset-4"
      >
        Download the filled EC2 example (.xlsx)
        <Download className="shrink-0" size={17} aria-hidden="true" />
      </TrackedLink>
    </div>
  );
}

const toc = [
  { id: "why-bill-increased", label: "Find why your AWS bill increased" },
  { id: "cost-checklist", label: "Choose what to investigate first" },
  { id: "worksheet", label: "Download the cost-review worksheet" },
  { id: "baseline", label: "Build a trustworthy cost baseline" },
  { id: "idle-resources", label: "Remove idle and orphaned resources" },
  { id: "ec2", label: "Reduce EC2 costs safely" },
  { id: "rightsizing-example", label: "A worked EC2 savings example" },
  { id: "storage-databases", label: "Optimize storage and databases" },
  { id: "commitments", label: "Use commitments at the right time" },
  { id: "guardrails", label: "Prevent costs from returning" },
  { id: "measure-savings", label: "Measure savings after the change" },
  { id: "plan", label: "A practical 30-day plan" },
];

const costChecks = [
  { id: "idle-resources", title: "Unused resources still cost money", check: "Confirm the owner, dependencies and recovery needs of old volumes, snapshots and development environments.", action: "Check idle resources" },
  { id: "ec2", title: "EC2 runs below capacity", check: "Compare CPU, memory, traffic peaks and recovery capacity before choosing a smaller instance or a schedule.", action: "Review EC2 costs" },
  { id: "storage-databases", title: "Storage and database costs keep growing", check: "Check retained data, provisioned IOPS, replicas and access patterns before changing storage or database capacity.", action: "Review storage and databases" },
  { id: "network-costs", title: "Network charges are unexpectedly high", check: "Separate NAT Gateway hours, processed data and transfer charges. Trace the traffic before changing routes.", action: "Trace network costs" },
  { id: "log-costs", title: "Logging costs jumped after a release", check: "Identify the application producing more logs, then check ingestion, retention and query usage.", action: "Review CloudWatch costs" },
  { id: "commitments", title: "Usage fell but the invoice did not", check: "Check commitment payments and remaining storage or network charges before counting the change as a cash saving.", action: "Check commitment coverage" },
];

export default function AwsCostReductionBlog() {
  return (
    <>
      <SEO
        title="Reduce AWS Costs: Checklist & Free Worksheet | Anrotex"
        description={description}
        path="/blog/reduce-aws-costs"
        type="article"
        image={image} imageAlt={imageAlt}
        structuredData={[
          articleSchema({
            image,
            headline: "How to reduce AWS costs: a practical checklist",
            description,
            path: "/blog/reduce-aws-costs",
            datePublished: "2026-06-16",
            dateModified: "2026-12-22",
          }),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/blog" },
            { name: "Reduce AWS Costs", path: "/blog/reduce-aws-costs" },
          ]),
        ]}
      />

      <InsightArticle
        eyebrow="AWS cost optimization"
        title="How to reduce AWS costs: a practical checklist"
        description="In this example, resizing three EC2 instances cuts the monthly compute estimate from US$372.30 to US$186.15. Use the free worksheet to compare costs and plan a peak traffic test."
        introActions={
          <>
            <WorksheetDownloads />
            <p className="mt-3 text-sm text-brand-teal">
              No email required.{" "}
              <Link to="/downloads-policy" className="underline underline-offset-4">Download terms and safe use</Link>
            </p>
          </>
        }
        published="16 June 2026"
        updated="22 December 2026"
        readTime="16 minute read"
        toc={toc}
        ctaTitle="Want help with your AWS bill?"
        ctaDescription="We can help you trace the charges, estimate what a change could save and decide what to test first."
        ctaHref="/aws-cost-optimization"
        ctaLabel="Explore the AWS cost review"
      >
        <div className="rounded-xl border border-brand-navy/10 bg-brand-stone/55 p-6 md:p-8">
          <p className="!mt-0 text-xl font-semibold leading-relaxed text-brand-navy">
            What would a smaller EC2 instance save you?
          </p>
          <p>
            At Linux On-Demand rates in US East (Ohio) on 3 December 2026, running
            three instances for 730 hours each costs US$372.30 at US$0.17 per hour
            or US$186.15 at US$0.085. This compares compute alone and assumes no
            Savings Plans or Reserved Instances. Check storage, network charges,
            peak load and recovery capacity before making a change.
          </p>
          <nav aria-label="Start your AWS cost review" className="mt-5 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
            <a href="#rightsizing-example">See the calculation and tests</a>
            <a href="#why-bill-increased">Find a bill increase</a>
            <a href="#network-costs">Check network charges</a>
            <TrackedLink to="#worksheet" eventSource="aws-guide-worksheet-intro">How to use the worksheet</TrackedLink>
          </nav>
          <p>Still paying after stopping EC2? <TrackedLink to="/blog/stopped-ec2-instance-charges" eventName="Article Click" eventSource="aws-guide-stopped-ec2">See how storage and an IP address can still cost US$19.60 a month</TrackedLink>.</p>
        </div>

        <h2 id="why-bill-increased">Why did your AWS bill increase?</h2>
        <p>
          First separate a change in usage from a change in what you pay for it.
          A busier product, a new deployment, an expired credit and an upfront
          commitment fee call for different actions. Use AWS Cost Explorer to
          narrow the increase before changing production resources.
        </p>
        <ol>
          <li><strong>Compare equivalent periods.</strong> Use complete days with the same account filters and cost basis. Compare the same number of days and similar weekday patterns; do not compare a partial month with a full month or a forecast with billed usage.</li>
          <li><strong>Find the service and the day.</strong> Group costs by Service and use daily granularity to find where the increase began. Compare that date with deployments, traffic changes and scheduled jobs.</li>
          <li><strong>Identify the charge.</strong> Filter to the service, then group by Usage type. Use Region or Linked account to narrow it further. Look for instance hours, storage, data processing or transfer rather than assuming every EC2-related charge is compute.</li>
          <li><strong>Check what changed in the bill.</strong> Review Charge type for credits, refunds and upfront fees. Compare usage quantities only within a consistent usage type and unit; a total mixing hours and gigabytes is not useful.</li>
          <li><strong>Connect the charge to a workload.</strong> Use tags, resource inventory and application metrics to identify the owner and purpose. Record the charge, likely cause and next check before choosing a change.</li>
        </ol>
        <p>
          AWS documents the available{" "}
          <a href="https://docs.aws.amazon.com/cost-management/latest/userguide/ce-filtering.html" rel="noreferrer" target="_blank">Cost Explorer filters and groupings</a>.
          Its data is refreshed at least daily, and some charges arrive later,
          so an incomplete day is not evidence that a change has worked. See{" "}
          <a href="https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html" rel="noreferrer" target="_blank">how Cost Explorer updates cost data</a>.
        </p>

        <h2 id="cost-checklist">Choose the first cost reduction to investigate</h2>
        <p>Start with the largest avoidable charge you can verify. Use the checks below to find the relevant steps, then estimate the effect on the whole workload before rollout.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {costChecks.map((item) => (
            <div key={item.id} className="flex flex-col rounded-2xl border border-brand-navy/10 bg-brand-stone/45 p-5">
              <h3 className="!pt-0 !text-lg">{item.title}</h3>
              <p className="!mt-3 text-sm leading-relaxed">{item.check}</p>
              <a href={`#${item.id}`} className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-brand-teal underline underline-offset-4">
                {item.action}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>

        <section aria-labelledby="worksheet" className="mt-8 rounded-xl border border-brand-navy/10 bg-brand-mint p-6 md:p-8">
          <h2 id="worksheet" className="!pt-0">Plan your AWS cost review</h2>
          <p>
            Use the free worksheet to record your cost baseline, assign an owner,
            estimate a change, and agree performance and recovery checks. After
            rollout, compare costs and workload volume to see what changed.
          </p>
          <ul>
            <li><strong>Plan:</strong> scope, costs, commitments, effort and checks before rollout.</li>
            <li><strong>Results:</strong> costs before and after, cost per workload unit, and the next action.</li>
          </ul>
          <WorksheetDownloads />
          <p>Want an engineer to check your figures? <TrackedLink to="/aws-cost-optimization#aws-review" eventName="Service Click" eventSource="worksheet-review-scope">See what the US$500 AWS review covers</TrackedLink> or <TrackedLink to="/contact?focus=aws-review" eventSource="worksheet-review-enquiry">request a review of one workload</TrackedLink>.</p>
          <p>The completed example includes the EC2 rates, calculation and checks. Use the Results sheet to record your measurements after rollout.</p>
          <DownloadNotice />
        </section>

        <section aria-labelledby="aws-review-heading" className="mt-8 rounded-xl border border-brand-navy/15 bg-brand-stone/55 p-6 md:p-8">
          <p className="!m-0 text-xs font-bold uppercase tracking-[0.18em] text-brand-navy">{awsReview.name}</p>
          <h2 id="aws-review-heading" className="!pt-4">Want help reducing your AWS bill?</h2>
          <p>{awsReview.scope} Get a review of costs, access and reliability, a practical action plan and a 60-minute walkthrough.</p>
          <p><strong>{awsReview.price} one-time fee · {awsReview.days} business days</strong> after the scope is agreed and required access and inputs are ready. We use agreed read-only access or exports. Infrastructure changes are quoted separately.</p>
          <p><TrackedLink to="/aws-review-preview" eventName="Service Click" eventSource="aws-guide-review-preview">See what an AWS review includes</TrackedLink>, with an example cost finding and action plan.</p>
          <p>Comparing providers? Use our <TrackedLink to="/blog/fixed-price-aws-cost-audit" eventName="Article Click" eventSource="aws-guide-buyer-checklist">fixed-price AWS cost audit checklist</TrackedLink> to compare fees, scope and deliverables.</p>
          <div className="mt-6 flex flex-wrap items-center gap-5">
            <TrackedLink to={`/contact?focus=${awsReview.focus}`} eventSource="aws-guide-review-enquiry" className="inline-flex items-center gap-2 rounded-full bg-brand-navy px-6 py-3.5 text-sm font-bold !text-brand-off-white !no-underline transition hover:bg-brand-teal">
              {awsReview.action}<ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </TrackedLink>
            <TrackedLink to={`/services#${awsReview.focus}`} eventName="Service Click" eventSource="aws-guide-review-offer" className="font-semibold underline underline-offset-4">See the full scope and pricing terms</TrackedLink>
          </div>
          <p className="!mb-0 text-sm">Prices are in US dollars. Applicable taxes and cloud usage are additional. Savings depend on the findings and any later changes you choose to make.</p>
        </section>

        <h2 id="baseline">1. Build a trustworthy AWS cost baseline</h2>

        <p>
          Start with the last three complete billing months, then inspect recent
          daily spend for changes hidden by monthly totals. Break down the largest
          services before reviewing individual resources. Include month-end jobs,
          traffic peaks, deployments, and seasonal events when choosing the
          utilization window; three months alone may not capture an annual peak.
        </p>

        <p>
          Save the dates, account and region filters, currency, and cost basis
          alongside the report. AWS Cost Explorer offers{" "}
          <a href="https://docs.aws.amazon.com/cost-management/latest/userguide/ce-exploring-data.html" rel="noreferrer" target="_blank">
            different cost views
          </a>
          : amortized cost spreads commitment fees over their term, while net
          amortized cost also reflects applicable discounts. Use the same basis
          before and after a change, and account separately for credits, refunds,
          tax, and one-off charges. A lower invoice after a credit does not establish
          a lower recurring run rate.
        </p>

        <p>
          Start with AWS Cost Explorer and{" "}
          <a
            href="https://docs.aws.amazon.com/cost-management/latest/userguide/cost-optimization-hub.html"
            rel="noreferrer"
            target="_blank"
          >
            AWS Cost Optimization Hub
          </a>
          . Cost Optimization Hub consolidates recommendations for rightsizing,
          idle resources, Savings Plans, and reservations across supported AWS
          services. Treat its estimated savings as a prioritized investigation
          list. Check each recommendation before applying it.
        </p>

        <h3>Create a cost map that engineering can act on</h3>

        <ul>
          <li>
            Break spend down by account, service, region, environment, and
            workload.
          </li>
          <li>
            Activate cost-allocation tags for owner, product, environment, and
            cost centre.
          </li>
          <li>
            Separate production, non-production, shared-platform, and unallocated
            spend.
          </li>
          <li>
            Record unit metrics such as cost per customer, transaction, build, or
            request where they are meaningful.
          </li>
        </ul>

        <p>
          AWS documents how activated{" "}
          <a
            href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/custom-tags.html"
            rel="noreferrer"
            target="_blank"
          >
            cost-allocation tags
          </a>{" "}
          can feed Cost Explorer reports and budgets. The immediate objective is
          accountability: every meaningful cost should have an owner who can
          explain what business outcome it supports.
        </p>

        <h2 id="idle-resources">2. Remove idle and orphaned resources first</h2>

        <p>
          Idle-resource cleanup is usually the lowest-risk place to begin because
          it removes spend without changing the capacity of a healthy production
          workload. Verify ownership and recovery requirements before deletion,
          then work through:
        </p>

        <ul>
          <li>Unattached EBS volumes and snapshots outside the retention policy.</li>
          <li>Unused Elastic IP addresses and old load balancers.</li>
          <li>Stopped EC2 instances that still retain paid storage.</li>
          <li>Idle RDS instances, replicas, and non-production databases.</li>
          <li>Development environments running overnight or on weekends.</li>
          <li>Old container images, log groups, and backups with no expiry policy.</li>
        </ul>

        <p>
          Use a quarantine window for uncertain resources: tag the item, notify
          its presumed owner, stop it when safe, monitor for impact, and delete it
          only after the agreed recovery window. This makes cleanup repeatable
          without turning cost optimization into an outage exercise.
        </p>

        <div className="mt-8 rounded-2xl border border-brand-navy/10 bg-brand-stone/55 p-6">
          <h3 className="!mt-0">Stopping a resource does not stop every charge</h3>
          <p>
            A stopped EC2 instance no longer incurs instance usage charges, but
            retained EBS volumes and Elastic IP addresses can still cost money.
            Check the{" "}
            <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html" rel="noreferrer" target="_blank">
              EC2 billing rules by instance state
            </a>{" "}
            before forecasting savings; commitments also need a separate review.
          </p>
          <p>
            For supported RDS instances, stopping leaves storage and other
            retained-resource charges in place, and RDS automatically starts the
            instance again after seven consecutive days. Use the{" "}
            <a href="https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_StopInstance.html" rel="noreferrer" target="_blank">
              RDS stopping limitations and billing guidance
            </a>{" "}
            when planning a non-production schedule.
          </p>
        </div>

        <h2 id="ec2">3. How to reduce EC2 costs safely</h2>

        <p>
          EC2 cost reduction should use CPU, memory, network, disk, and
          application-level performance data. CPU alone is not enough for
          memory-heavy databases, network appliances, or workloads with bursty
          latency requirements.
        </p>

        <p>
          Verify that memory data actually exists. Compute Optimizer can use
          memory metrics collected through the CloudWatch agent or supported
          external observability integrations; see its{" "}
          <a href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/ec2-metrics-analyzed.html" rel="noreferrer" target="_blank">
            EC2 metrics requirements
          </a>
          . Missing memory data is a reason to collect more evidence before
          approving a smaller instance.
        </p>

        <h3>Rightsize from observed demand</h3>

        <p>
          AWS Compute Optimizer analyzes resource configuration and utilization
          metrics to produce rightsizing recommendations and projected
          price-performance tradeoffs. Review the{" "}
          <a
            href="https://docs.aws.amazon.com/compute-optimizer/latest/ug/view-ec2-recommendations.html"
            rel="noreferrer"
            target="_blank"
          >
            EC2 recommendation details
          </a>
          , then validate the proposed instance family and size against peak
          traffic, memory headroom, storage throughput, network requirements, and
          recovery targets.
        </p>

        <h3>Match capacity to time and demand</h3>

        <ul>
          <li>
            Schedule predictable non-production workloads to stop outside working
            hours.
          </li>
          <li>
            Use Auto Scaling groups so steady-state capacity does not need to
            cover every peak.
          </li>
          <li>
            Evaluate Graviton-compatible instance families after application and
            dependency testing.
          </li>
          <li>
            Use Spot Instances for interruption-tolerant workers, batch jobs, and
            flexible container capacity. Avoid it for workloads that cannot handle
            interruption.
          </li>
        </ul>

        <h3>Compare potential savings and performance risks</h3>
        <p className="text-sm">On small screens, scroll the table horizontally to see all four columns.</p>
        <div role="region" aria-label="AWS cost opportunities and verification" tabIndex={0} className="mt-8 overflow-x-auto rounded-2xl border border-brand-navy/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-teal">
          <table>
            <thead>
              <tr>
                <th>Opportunity</th>
                <th>Potential benefit</th>
                <th>Risk to check</th>
                <th>How to verify</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Downsize an EC2 instance</td>
                <td>Lower hourly compute cost</td>
                <td>Memory, throughput, and headroom during peaks or failover</td>
                <td>Compare billed usage and peak latency, errors, and saturation</td>
              </tr>
              <tr>
                <td>Schedule non-production</td>
                <td>Fewer paid instance hours</td>
                <td>Overnight jobs, restart dependencies, and access requirements</td>
                <td>Check the schedule, billed hours, and retained storage charges</td>
              </tr>
              <tr>
                <td>Remove an orphaned volume</td>
                <td>Eliminate unnecessary storage charges</td>
                <td>Unknown owner, recovery dependency, or retention requirement</td>
                <td>Confirm approval and recovery policy, then check storage usage</td>
              </tr>
              <tr>
                <td>Change an S3 lifecycle rule</td>
                <td>Lower cost for older or temporary data</td>
                <td>Retrieval, transition fees, minimum durations, and recovery time</td>
                <td>Compare total storage and access cost after the transition</td>
              </tr>
              <tr>
                <td>Review NAT and transfer paths</td>
                <td>Reduce avoidable processing or transfer charges</td>
                <td>Connectivity, routing, and endpoint costs</td>
                <td>Check gateway hours, processed bytes, and related transfer charges</td>
              </tr>
              <tr>
                <td>Buy a commitment</td>
                <td>Discount eligible, stable usage</td>
                <td>Unused commitment after migrations or demand changes</td>
                <td>Track utilization and total effective cost, not coverage alone</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2 id="rightsizing-example">4. Worked example: test a smaller EC2 instance</h2>
        <p>
          Suppose a service runs on three c6i.xlarge instances in US East (Ohio),
          each with 4 vCPUs and 8 GiB of memory. Across 28 representative days, including scheduled jobs and a
          known traffic peak, the highest observed five-minute CPU value is 30%
          and memory reaches 2.5 GiB per instance. A c6i.large has 2 vCPUs and
          4 GiB of memory, making it a candidate for testing. Those
          observations alone do not prove it can handle shorter bursts or failover.
        </p>
        <div className="mt-6 rounded-2xl border border-brand-navy/10 bg-brand-stone/55 p-6">
          <p className="!mt-0 font-bold">Calculate the monthly compute cost</p>
          <p>
            AWS lists Linux On-Demand rates in US East (Ohio) at $0.17 per hour
            for c6i.xlarge and $0.085 for c6i.large, checked on 3 December 2026.
            This comparison uses shared tenancy, three instances running for
            730 hours each, and no Savings Plans or Reserved Instances.
          </p>
          <div className="overflow-x-auto">
            <table className="!min-w-0">
              <caption className="sr-only">Monthly EC2 instance usage at 730 hours per instance, in US dollars</caption>
              <thead><tr><th scope="col">Configuration</th><th scope="col">Monthly compute cost</th></tr></thead>
              <tbody>
                <tr><th scope="row">3 × c6i.xlarge</th><td><strong>$372.30</strong><br /><span>3 × 730 × $0.17</span></td></tr>
                <tr><th scope="row">3 × c6i.large</th><td><strong>$186.15</strong><br /><span>3 × 730 × $0.085</span></td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Potential compute reduction: $186.15 per month, or 50%.</strong> The smaller configuration still needs to pass load and recovery tests.</p>
          <p className="!mb-0">
            Check the current <a href="https://aws.amazon.com/ec2/pricing/on-demand/" rel="noreferrer" target="_blank">AWS On-Demand prices</a> and <a href="https://aws.amazon.com/ec2/instance-types/c6i/" rel="noreferrer" target="_blank">C6i specifications</a> before using these figures.
            Hours vary by month. Use your actual region, operating system, rates and running hours.
          </p>
        </div>
        <GuideExample image={image} imageAlt={imageAlt} section="/blog/reduce-aws-costs#worksheet"
          summary="For three Linux instances running 730 hours each in Ohio, switching from c6i.xlarge to c6i.large would halve the monthly On-Demand compute estimate from US$372.30 to US$186.15. Test how the smaller instances handle peak traffic and a failure before you resize." />

        <h3>What happens to the rest of the bill?</h3>
        <ul>
          <li><strong>EBS volumes and snapshots:</strong> keeping the same storage and retention leaves those charges in place.</li>
          <li><strong>Load balancers, NAT gateways and data transfer:</strong> a smaller instance does not remove these resources or their traffic charges.</li>
          <li><strong>Savings Plans and reservations:</strong> a commitment payment can stay the same. Freed coverage may help another eligible workload, but it may not reduce the next invoice.</li>
          <li><strong>Testing and rollout:</strong> include temporary extra instances, engineering time, support and tax when comparing the full cost.</li>
        </ul>
        <p>
          The $186.15 estimate covers instance usage only. Add the other charges to both sides before forecasting savings for the whole workload. The <a href="#worksheet">completed EC2 plan</a> keeps these assumptions beside the calculation.
        </p>
        <ol>
          <li>Check the candidate&apos;s network and EBS throughput, CPU credits where relevant, memory headroom, and application compatibility.</li>
          <li>Test representative peaks and failure scenarios against agreed latency, error-rate, queue, and saturation limits.</li>
          <li>Keep the previous configuration ready for rollback, then use an approved staged rollout with an owner watching the metrics.</li>
          <li>Compare actual usage and effective cost after a representative observation period; record any extra capacity or costs needed to maintain performance.</li>
        </ol>
        <p>
          See the checks to make before switching instance sizes in our{" "}
          <TrackedLink to="/aws-cost-optimization#sample-finding" eventName="Service Click" eventSource="aws-guide-example">
            EC2 rightsizing example
          </TrackedLink>.
        </p>

        <h2 id="storage-databases">5. Optimize EBS, S3, RDS, and EKS together</h2>

        <h3>EBS and snapshot hygiene</h3>

        <p>
          Look for unattached volumes, oversized provisioned IOPS, obsolete
          snapshots, and volumes whose type no longer matches the workload. Treat
          snapshot retention as a documented recovery policy instead of allowing
          backups to accumulate indefinitely.
        </p>

        <h3>S3 lifecycle and access patterns</h3>

        <p>
          S3 costs include storage, requests, retrieval, and data movement. Use
          access-pattern evidence before moving data between classes.{" "}
          <a
            href="https://docs.aws.amazon.com/AmazonS3/latest/userguide/cost-optimization.html"
            rel="noreferrer"
            target="_blank"
          >
            AWS S3 cost-optimization guidance
          </a>{" "}
          describes lifecycle rules, Intelligent-Tiering, and purpose-built
          storage classes. Include retrieval and transition fees, minimum storage
          durations, and recovery requirements in the comparison. Add expiry rules for temporary objects, incomplete
          multipart uploads, and logs that exceed their required retention.
        </p>

        <h3>RDS and database costs</h3>

        <p>
          Review instance class, storage, IOPS, replicas, Multi-AZ requirements,
          backup retention, and database connection patterns together. A smaller
          database instance is not a saving if it increases latency or moves the
          bottleneck into application retries.
        </p>

        <h3>EKS and container platforms</h3>

        <p>
          For EKS, connect pod requests to actual workload usage, then review node
          utilization and autoscaling. Requests influence scheduling and capacity
          allocation; CPU limits can cause throttling, while exceeding memory
          limits can cause a container to be killed. Review{" "}
          <a href="https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/" rel="noreferrer" target="_blank">
            Kubernetes requests and limits
          </a>{" "}
          separately, then optimize workload and node capacity together.
        </p>

        <h3 id="network-costs">NAT Gateways and data transfer</h3>
        <p>
          Separate gateway hours, processed data, and transfer charges before
          changing routes. The{" "}
          <a href="https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-pricing.html" rel="noreferrer" target="_blank">
            AWS NAT Gateway pricing guidance
          </a>{" "}
          helps identify which charges a change could affect. For suitable
          VPC-to-S3 traffic, an{" "}
          <a href="https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html" rel="noreferrer" target="_blank">
            S3 gateway endpoint
          </a>{" "}
          has no additional endpoint charge and can avoid routing that traffic
          through NAT. Interface endpoints have different pricing. Check routing
          and connectivity requirements, and include any remaining gateway hours
          and transfer costs in the estimate.
        </p>

        <p>Running containers on ECS Fargate? Use our <TrackedLink to="/blog/ecs-fargate-nat-gateway-vpc-endpoints#cost-calculator" eventName="Article Click" eventSource="aws-guide-fargate-network">NAT gateway vs VPC endpoints cost calculator</TrackedLink> to compare monthly networking costs using your traffic and rates. The guide also explains which connections to check before changing routes.</p>

        <h3 id="log-costs">CloudWatch logs and monitoring</h3>
        <p>
          If monitoring costs rise after a release, filter Cost Explorer to
          CloudWatch and group by Usage type. Separate ingestion, retained logs,
          queries and metrics before deciding what to reduce. AWS explains how
          to investigate these charges in its{" "}
          <a href="https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/cloudwatch_billing.html" rel="noreferrer" target="_blank">CloudWatch cost guide</a>.
        </p>
        <p>
          Check whether an application is emitting debug output, duplicate
          messages or repeated errors. Agree the logs needed for incidents and
          audit requirements before reducing volume or retention. Shorter retention
          addresses stored data; it does not reduce the cost of ingesting the same
          new logs. Limit query time ranges to the period you need to investigate,
          and compare costs after the next billing-data refresh.
        </p>

        <h2 id="commitments">6. Buy Savings Plans and reservations last</h2>

        <p>
          Commitment discounts can be valuable for stable baseline usage, but
          they do not remove waste. Buying a commitment against oversized or
          unnecessary infrastructure can lock the wrong cost structure in place.
        </p>

        <ol>
          <li>Remove idle resources and correct obvious configuration waste.</li>
          <li>Rightsize workloads and observe the new baseline.</li>
          <li>Separate stable usage from variable or interruptible capacity.</li>
          <li>Model commitment coverage conservatively.</li>
          <li>Track utilisation and renewal dates as owned financial decisions.</li>
        </ol>

        <p>
          <a href="https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html" rel="noreferrer" target="_blank">
            Savings Plans
          </a>{" "}
          involve a spending commitment per hour for one or three years. Reducing
          covered usage does not automatically reduce that payment. Check whether
          freed coverage can serve other eligible usage, and avoid adding a
          rightsizing estimate to a commitment estimate that assumes the old
          resource size. Model the combined final configuration once.
        </p>

        <h2 id="guardrails">7. Prevent the AWS bill from growing back</h2>

        <p>
          Savings decay when optimization remains a quarterly clean-up exercise.
          Add lightweight controls to normal engineering work:
        </p>

        <ul>
          <li>Budgets and anomaly alerts routed to accountable owners.</li>
          <li>Mandatory ownership and environment tags in Infrastructure as Code.</li>
          <li>Cost impact included in architecture and pull-request reviews.</li>
          <li>Expiry dates for temporary environments and experiments.</li>
          <li>A weekly review of unexpected spend and a monthly unit-cost review.</li>
          <li>A visible backlog ranked by saving, effort, and operational risk.</li>
        </ul>

        <h2 id="measure-savings">8. Verify savings after implementation</h2>
        <p>
          Record the comparison in the Results sheet of the{" "}
          <TrackedLink
            to="/downloads/aws-cost-review-worksheet.xlsx"
            reloadDocument
            download="anrotex-aws-cost-review-worksheet.xlsx"
            eventSource="aws-guide-worksheet-measurement"
          >
            downloadable AWS cost-review worksheet (.xlsx)
          </TrackedLink>.
          Keep the same scope, currency and cost basis in both periods.
        </p>
        <p>
          Keep three numbers separate: the estimated opportunity, the change in
          recurring effective cost, and the impact on the cash bill. A rightsizing
          change can release committed capacity without immediately reducing cash
          payments. Label the result accordingly.
        </p>
        <ol>
          <li><strong>Record the baseline.</strong> Save the reporting dates, resource scope, cost basis, commitment assumptions, traffic volume, and performance targets before making the change.</li>
          <li><strong>Log the rollout.</strong> Record what changed, its owner, deployment date, testing costs, and any rollback or replacement capacity.</li>
          <li><strong>Compare like-for-like periods.</strong> Include the same business cycles, use a complete observation window, and check cost per useful unit alongside total spend. Separate demand changes, credits, pricing changes, and unrelated releases.</li>
          <li><strong>Accept or revise the result.</strong> Verify reliability targets and costs across affected services. Record recurring savings separately from one-off implementation costs, and revisit the estimate if costs moved elsewhere.</li>
        </ol>
        <p>
          For example, cost per 1,000 successful transactions equals the scoped
          cost divided by successful transactions, multiplied by 1,000. Use a unit
          that reflects the workload: reduced spend during a traffic drop is not
          by itself evidence of improved efficiency.
        </p>
        <p>
          Our{" "}
          <TrackedLink to="/case-studies/fintech-aws-cost-reduction" eventName="Case Study Click" eventSource="aws-guide-measurement">
            fintech AWS cost-reduction case study
          </TrackedLink>{" "}
          shows how infrastructure improvements, Terraform, and blue-green
          delivery helped a payments platform lower AWS costs and release faster.
        </p>

        <h2 id="plan">9. A practical 30-day AWS cost-reduction plan</h2>

        <div role="region" aria-label="30-day AWS cost reduction plan" tabIndex={0} className="mt-8 overflow-x-auto rounded-2xl border border-brand-navy/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-teal">
          <table>
            <thead>
              <tr>
                <th>Period</th>
                <th>Work</th>
                <th>Output</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Days 1–5</td>
                <td>Baseline, ownership, tags, anomalies and idle-resource scan</td>
                <td>Cost map and verified quick-win list</td>
              </tr>
              <tr>
                <td>Days 6–12</td>
                <td>EC2, RDS, EBS, S3, network and container review</td>
                <td>Prioritised opportunity register with risk notes</td>
              </tr>
              <tr>
                <td>Days 13–21</td>
                <td>Implement low-risk cleanup and test rightsizing changes</td>
                <td>Initial cost and performance evidence; longer observation where needed</td>
              </tr>
              <tr>
                <td>Days 22–30</td>
                <td>Model commitments and install budgets, alerts and ownership</td>
                <td>Guardrails and a 60-day implementation backlog</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Common AWS cost-reduction mistakes</h2>

        <ul>
          <li>Buying Savings Plans before removing idle or oversized capacity.</li>
          <li>Rightsizing from average CPU while ignoring peaks and memory.</li>
          <li>Deleting resources without ownership and recovery checks.</li>
          <li>Optimizing one service while moving cost into network or storage.</li>
          <li>Celebrating forecast savings without measuring realised spend.</li>
          <li>Treating FinOps as a finance-only responsibility.</li>
        </ul>

        <div className="mt-14 rounded-xl bg-brand-mint p-7 md:p-10">
          <h2 className="!pt-0">Need a review across your wider platform?</h2>
          <p>
            Reviewing several accounts or a wider platform?{" "}
            <TrackedLink to="/aws-cost-optimization" eventName="Service Click" eventSource="aws-guide-bottom">
              Explore the AWS Cost Optimization Audit
            </TrackedLink>.
          </p>
          <p className="!mb-0">
            Ready to discuss your AWS bill?{" "}
            <TrackedLink to="/contact?focus=aws-audit" eventSource="aws-guide-enquiry">
              Book a free audit fit call
            </TrackedLink>.
          </p>
        </div>
      </InsightArticle>
    </>
  );
}
