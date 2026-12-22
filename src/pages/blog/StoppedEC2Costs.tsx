import GuideExample from "@/components/GuideExample";
import InsightArticle from "@/components/InsightArticle";
import SEO from "@/components/SEO";
import StoppedEC2Calculator from "@/components/StoppedEC2Calculator";
import TrackedLink from "@/components/TrackedLink";
import { articleSchema, breadcrumbSchema, SITE_URL } from "@/lib/seo";
import { STARTING_PROJECTS } from "@/lib/starting-projects";
import calculation from "@/content/examples/ec2-stopped-costs.py?raw";

const image = `${SITE_URL}/images/og/stopped-ec2-charges.png`;
const imageAlt = "A 200 GB gp3 volume costs US$16.00 and a retained Elastic IP costs US$3.60 over 30 days, for a total of US$19.60.";
const path = "/blog/stopped-ec2-instance-charges";
const title = "Stopped EC2 instances still costing money? Check these charges.";
const description = "Calculate stopped EC2 instance charges for EBS volumes, snapshots and Elastic IPs. Match AWS billing codes to resources and check what you can safely remove.";
const [review] = STARTING_PROJECTS;
const toc = [
  { id: "ec2-calculator", label: "Calculate remaining charges" },
  { id: "what-keeps-billing", label: "Which charges continue?" },
  { id: "find-the-charge", label: "Find the charge in AWS" },
  { id: "cost-example", label: "A stopped-instance cost example" },
  { id: "check-resources", label: "Check what you still need" },
  { id: "commitments", label: "Check commitments and capacity" },
  { id: "reduce-ec2-bill", label: "Reduce your EC2 bill safely" },
  { id: "questions", label: "Common questions" },
];
const codeClass = "mt-6 overflow-x-auto rounded-2xl bg-brand-navy p-5 text-sm leading-6 text-brand-off-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-teal";

export default function StoppedEC2Costs() {
  return <>
    <SEO title="Stopped EC2 Instance Charges: What Still Costs | Anrotex" description={description} path={path} type="article"
      image={image} imageAlt={imageAlt} structuredData={[
        articleSchema({ headline: title, description, path, image, datePublished: "2026-12-06", dateModified: "2026-12-22", reviewed: false }),
        breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Insights", path: "/blog" }, { name: "Stopped EC2 charges", path }]),
      ]} />
    <InsightArticle eyebrow="AWS costs" title={title}
      description="You stopped the instance, but the AWS bill kept growing. Follow the remaining charges before deciding what to remove."
      introActions={<a href="#ec2-calculator" className="mt-5 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Calculate your stopped EC2 costs</a>}
      published="6 December 2026" updated="22 December 2026" readTime="8 minute read" reviewed={false} toc={toc}
      ctaTitle="Find out which AWS charges you can remove."
      ctaDescription="Tell us which workload you have stopped and which charges remain. We can agree a review of its costs, dependencies and recovery needs."
      ctaHref="/contact?focus=aws-review" ctaLabel="Discuss an AWS review">

      <p><strong>A stopped EC2 instance stops incurring instance usage charges. It does not remove its disks, backups or every resource around it.</strong> EBS volumes and retained Elastic IP addresses can continue to cost money. Existing commitments also need a separate check.</p>
      <p>This is easy to miss when you shut down a development environment or retire an old application. The instance says <code>stopped</code>, but the bill describes several different resources.</p>
      <p>To reduce your EC2 bill, start with the charge that is still growing. For a wider review of how to reduce AWS costs, use our <TrackedLink to="/blog/reduce-aws-costs" eventName="Article Click" eventSource="stopped-ec2-cost-guide">AWS cost optimization checklist</TrackedLink>.</p>

      <StoppedEC2Calculator />

      <h2 id="what-keeps-billing">Which charges continue after you stop an EC2 instance?</h2>
      <figure className="my-8 rounded-2xl border border-brand-navy/20 p-5 md:p-7">
        <figcaption className="font-bold text-brand-navy">Stopping compute leaves other resources in place.</figcaption>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-brand-navy p-5 text-brand-off-white">
            <p className="!m-0 !text-lg !text-brand-off-white font-bold">EC2 instance: stopped</p>
            <p className="!mb-0 !mt-3 !text-base !text-brand-off-white">No instance usage charge while it stays stopped.</p>
          </div>
          <div className="rounded-xl border border-brand-navy/25 p-5">
            <p className="!m-0 !text-lg font-bold">Resources retained</p>
            <p className="!mb-0 !mt-3 !text-base">EBS volumes, snapshots and Elastic IP addresses can still add to the bill.</p>
          </div>
        </div>
        <p className="!mb-0 !mt-5 !text-base">Savings Plans, Reserved Instances and reserved capacity have their own billing rules.</p>
      </figure>
      <p>AWS documents the distinction in its <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html">instance lifecycle guide</a>. Check the actual EC2 state: closing an SSH session or stopping your application does not stop the instance.</p>
      <ul>
        <li><strong>EBS volumes:</strong> the root disk and attached data disks remain provisioned. An empty disk or a disk detached from an instance can still be billed.</li>
        <li><strong>Snapshots:</strong> saved backups have a separate storage charge. Stopping the instance does not remove them.</li>
        <li><strong>Elastic IP addresses:</strong> an address kept in your account can still be charged, even when it is not serving traffic.</li>
        <li><strong>Other infrastructure:</strong> a NAT gateway, load balancer or database is a separate resource. Check whether it is still running and whether another application uses it.</li>
      </ul>
      <p>AWS’s <a href="https://docs.aws.amazon.com/awsaccountbilling/latest/aboutv2/checklistforunwantedcharges.html">unexpected charges checklist</a> explains retained resources and charges across regions. A single stopped instance is not evidence that an entire account is idle.</p>

      <h2 id="find-the-charge">Find the remaining charge in Cost Explorer</h2>
      <ol>
        <li><strong>Choose a period after the stop.</strong> Include several complete days. Record when the instance stopped so you can separate earlier usage from later charges.</li>
        <li><strong>Check the account and region.</strong> Use the linked-account and region filters when you manage more than one environment.</li>
        <li><strong>Group by service, then usage type.</strong> Open the service with continuing costs and inspect its usage types. Storage, public IPv4 and instance usage are different charges.</li>
        <li><strong>Check the charge type.</strong> Separate usage from recurring fees, credits and refunds. Use the same cost view when comparing periods.</li>
        <li><strong>Match the charge to a resource.</strong> Compare the billing line with the EC2, EBS or VPC inventory in that account and region.</li>
      </ol>
      <p>These filters are described in the <a href="https://docs.aws.amazon.com/cost-management/latest/userguide/ce-filtering.html">Cost Explorer reference</a>. Usage-type names may include a region prefix. Avoid adding unlike usage units together: GB-months and instance hours do not describe the same thing.</p>
      <h3>Match the usage type to the resource</h3>
      <p>Look for the part after the region prefix. A usage type tells you what AWS billed. Check the resource ID and dates before attributing it to a stopped instance.</p>
      <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="AWS billing codes and console locations">
        <table className="w-full text-left text-sm">
          <thead><tr><th scope="col">Usage type</th><th scope="col">Charge</th><th scope="col">Where to check</th></tr></thead>
          <tbody>
            {[
              ["EBS:VolumeUsage.gp3", "Provisioned gp3 disk space", "EC2 → Volumes. Match the volume ID to the instance’s Storage tab."],
              ["EBS:VolumeUsage.gp2", "Provisioned gp2 disk space", "EC2 → Volumes. Check the size and attachment."],
              ["EBS:VolumeUsage.io2", "Provisioned io2 disk space", "EC2 → Volumes. Check provisioned IOPS separately."],
              ["EBS:SnapshotUsage", "Standard snapshot storage", "EC2 → Snapshots. Check the source volume and retention policy."],
              ["PublicIPv4:IdleAddress", "Unused public IPv4 address", "EC2 → Elastic IP addresses. Check whether the address is still allocated."],
              ["PublicIPv4:InUseAddress", "Public IPv4 address in use", "VPC → IP Address Manager → Public IP insights. Identify the associated resource."],
            ].map(([usage, charge, location]) => <tr key={usage}>
              <th scope="row" className="!p-2 [overflow-wrap:anywhere]">{usage}</th><td className="!p-2">{charge}</td><td className="!p-2">{location}</td>
            </tr>)}
          </tbody>
        </table>
      </div>
      <p>See AWS’s lists of <a href="https://docs.aws.amazon.com/ebs/latest/userguide/ebs-billing-usage-reports.html">EBS usage types</a> and <a href="https://docs.aws.amazon.com/vpc/latest/userguide/vpc-billing-usage-reports.html">VPC usage types</a> for other billing codes.</p>
      <p>Keep a record of the resource, owner, current charge and proposed action in the <TrackedLink to="/blog/reduce-aws-costs#worksheet" eventName="Article Click" eventSource="stopped-ec2-worksheet">free AWS cost-review worksheet</TrackedLink>. That makes it easier to check whether the later bill changed for the reason you expected.</p>

      <h2 id="cost-example">A stopped instance can still leave US$19.60 in monthly charges</h2>
      <p>Consider an instance that stays stopped for a full 30-day month, with a 200 GB gp3 volume and one retained, AWS-provided Elastic IP address. At US$0.08 per GB-month for storage and US$0.005 per address-hour, these two charges are:</p>
      <div className="my-6 overflow-x-auto rounded-2xl border border-brand-navy/20" role="region" aria-label="Stopped EC2 cost calculation" tabIndex={0}>
        <table className="!m-0 w-full !min-w-0 table-fixed text-left !text-sm">
          <caption className="px-4 py-3 text-left font-semibold">30 days, one disk, one retained address</caption>
          <thead><tr><th scope="col" className="!p-4">Charge</th><th scope="col" className="!p-4">30-day cost</th></tr></thead>
          <tbody>
            <tr><th scope="row" className="!p-4 font-medium">EBS storage</th><td className="!p-4"><strong>US$16.00</strong><br />200 × US$0.08</td></tr>
            <tr><th scope="row" className="!p-4 font-medium">Retained IPv4</th><td className="!p-4"><strong>US$3.60</strong><br />1 × 720 × US$0.005</td></tr>
            <tr><th scope="row" className="!p-4">Total for these two items</th><td className="!p-4 font-bold">US$19.60</td></tr>
          </tbody>
        </table>
      </div>
      <p>The storage rate comes from the <a href="https://aws.amazon.com/ebs/pricing/">AWS EBS pricing example</a>; the address rate is listed under <a href="https://aws.amazon.com/vpc/pricing/">public IPv4 pricing</a>. Prices were checked on 6 December 2026. Use your region’s rate and actual billing period. The calculation assumes baseline gp3 performance and excludes snapshots, extra IOPS or throughput, other services, commitments, credits and tax.</p>
      <p>Even if the disk contains only 20 GB of files, this example still pays for 200 GB of provisioned capacity. The useful question is whether the retained disk is still needed and whether its size suits that need.</p>
      <details className="my-6 rounded-2xl border border-brand-navy/20 p-5">
        <summary className="cursor-pointer font-bold text-brand-navy">Recalculate the example with Python</summary>
        <p>Save this as <code>ec2_stopped_costs.py</code> and run <code>python3 ec2_stopped_costs.py</code>. It calculates the two charges locally and does not connect to AWS. Replace the storage size, address count and rates with your own values for a full 30-day month.</p>
        <pre className={codeClass} tabIndex={0} aria-label="Python calculation for retained EC2 resources"><code className="!bg-transparent !p-0 !text-inherit">{calculation}</code></pre>
        <p>Our run returned US$16.00 for storage, US$3.60 for the address and US$19.60 in total. Compare the estimate with your actual billing lines. See the <TrackedLink to="/downloads-policy" eventName="Article Click" eventSource="stopped-ec2-code-terms">sample code terms</TrackedLink> before adapting it.</p>
      </details>

      <GuideExample image={image} imageAlt={imageAlt} section={path + "#cost-example"}
        summary="Stopping an EC2 instance can leave storage and address charges on your bill. At US$0.08 per GB-month and US$0.005 per address-hour, a 200 GB gp3 volume and one retained Elastic IP cost US$19.60 over 30 days. Check who needs each resource before you remove it." />

      <h2 id="check-resources">Check what you still need before removing it</h2>
      <h3>EBS volumes and snapshots</h3>
      <p>In the EC2 console, select the stopped instance and inspect its Storage tab. Record the volume IDs. In Volumes, review their size, type, provisioned performance and attachments. Also check volumes marked <code>available</code>, which are not currently attached.</p>
      <p>Unattached does not mean disposable. A volume may hold recovery data or belong to a paused migration. Confirm its owner and retention requirements. If it needs a backup before removal, agree how that backup will be restored and how long it will be retained. Snapshots can reduce what you keep online, but they are still paid storage.</p>
      <h3>Elastic IP addresses</h3>
      <p>AWS normally releases an automatically assigned public IPv4 address when an instance stops. An Elastic IP address is different: it persists. Check the address allocation and association in the EC2 console, plus any DNS records or customer allowlists that rely on it. AWS explains this behaviour in its <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/how-ec2-instance-stop-start-works.html">stop and start guide</a>.</p>
      <p>Releasing an address can break a later restart or an external integration. Confirm how the application will reconnect before giving it up.</p>
      <h3>Networking that remains available</h3>
      <p>A NAT gateway has an hourly availability charge as well as a data-processing charge. Turning off an instance behind it does not remove that hourly cost. See <a href="https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-pricing.html">AWS’s NAT gateway billing rules</a> and our <TrackedLink to="/blog/ecs-fargate-nat-gateway-vpc-endpoints" eventName="Article Click" eventSource="stopped-ec2-networking">NAT gateway and VPC endpoint cost comparison</TrackedLink>.</p>
      <p>Check shared routes and applications before changing the network. Replacing a NAT gateway with several endpoints can introduce other recurring charges.</p>

      <h2 id="commitments">Why stopping an instance may not reduce a committed bill</h2>
      <p>Savings Plans exchange an hourly spending commitment for discounted eligible usage. Stopping an instance does not cancel that commitment. Check whether other eligible usage consumes it and whether utilization falls after the stop. The <a href="https://docs.aws.amazon.com/savingsplans/latest/userguide/what-is-savings-plans.html">Savings Plans guide</a> explains the commitment model.</p>
      <p>Reserved Instances also continue under their payment terms. AWS explicitly lists these ongoing charges in its <a href="https://docs.aws.amazon.com/cost-management/latest/userguide/coh-stop-idle-resources.html">idle-resource guidance</a>. Do not calculate savings by multiplying removed hours by the On-Demand rate when those hours were already covered.</p>
      <p>Check On-Demand Capacity Reservations separately. They reserve capacity rather than simply changing the price of a running instance. An active reservation can remain chargeable when no instance uses it. Review its state and terms before deciding whether to keep or cancel it. See the <a href="https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/capacity-reservations-pricing-billing.html">Capacity Reservation billing guide</a>.</p>

      <h2 id="reduce-ec2-bill">An EC2 cost reduction checklist you can use safely</h2>
      <ol>
        <li>Identify the exact charge, account, region and resource.</li>
        <li>Confirm who owns it and what depends on it.</li>
        <li>Agree what must remain recoverable and for how long.</li>
        <li>Review the proposed change, including its effect on commitments and shared services.</li>
        <li>Make the approved change and check that the application or recovery process still works.</li>
        <li>Compare complete billing periods using the same cost view. Record any cost that moved to storage, backups or another service.</li>
      </ol>
      <p>If you schedule development instances to stop overnight, include the time needed to restart services and run checks before the team arrives. For instances managed by an autoscaling system, change the intended capacity through that system; stopping one machine can cause a replacement to appear.</p>
      <p>For instances that need to keep running, the <TrackedLink to="/blog/reduce-aws-costs#rightsizing-example" eventName="Article Click" eventSource="stopped-ec2-rightsizing">worked EC2 rightsizing example</TrackedLink> shows a different way to assess cost reduction without assuming every workload can be switched off.</p>

      <aside className="my-10 rounded-2xl border border-brand-navy/20 bg-brand-stone/30 p-6 md:p-8" aria-labelledby="review-help">
        <h2 id="review-help" className="!mt-0">Need help tracing the charges?</h2>
        <p>The <TrackedLink to="/aws-cost-optimization#aws-review" eventName="Service Click" eventSource="stopped-ec2-review-offer">{review.name}</TrackedLink> costs {review.price} and covers one agreed workload, one account and one primary region, with up to 20 agreed resources. You receive cost, access and reliability findings with a practical action plan.</p>
        <p>See the <TrackedLink to="/aws-review-preview" eventName="Article Click" eventSource="stopped-ec2-review-preview">review preview</TrackedLink> and <TrackedLink to="/services#pricing-terms" eventName="Service Click" eventSource="stopped-ec2-review-terms">scope and pricing terms</TrackedLink>. Infrastructure changes are agreed separately.</p>
        <TrackedLink to="/contact?focus=aws-review" eventName="CTA Click" eventSource="stopped-ec2-review-enquiry" className="inline-flex rounded-full bg-brand-navy px-6 py-3 font-bold !text-brand-off-white !no-underline">Discuss your AWS costs</TrackedLink>
      </aside>

      <p>Also running Azure? A VM can still incur compute charges after shutdown. <TrackedLink to="/blog/azure-vm-stopped-vs-deallocated" eventName="Article Click" eventSource="ec2-azure">Compare stopped and deallocated Azure VMs.</TrackedLink></p>
      <h2 id="questions">Common questions about stopped EC2 charges</h2>
      <h3>Does a stopped EC2 instance cost money?</h3>
      <p>There is no instance usage charge while it is stopped, but retained resources and existing commitments can still be billed. Check the individual charge types rather than treating the stopped state as a zero-cost environment.</p>
      <h3>Will terminating the instance remove every charge?</h3>
      <p>No. Termination and stopping are different actions. Whether an attached EBS volume is deleted depends on its deletion setting. Snapshots and other retained resources need their own review. Confirm the data you need before terminating anything.</p>
      <h3>Should I buy a Savings Plan to reduce my AWS bill?</h3>
      <p>First establish which usage will remain after cleanup and scheduling. A commitment can fit steady eligible usage, but it is a poor substitute for understanding charges from resources you no longer need.</p>
    </InsightArticle>
  </>;
}
