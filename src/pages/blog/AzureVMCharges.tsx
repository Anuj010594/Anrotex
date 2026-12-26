import AzureVmCalculator from "@/components/AzureVmCalculator";
import InsightArticle from "@/components/InsightArticle";
import SEO from "@/components/SEO";
import TrackedLink from "@/components/TrackedLink";
import { articleSchema, breadcrumbSchema, SITE_URL } from "@/lib/seo";

const path = "/blog/azure-vm-stopped-vs-deallocated";
const title = "Why am I still paying for a stopped Azure VM?";
const description = "Enter your Azure VM rates and schedule to compare stopped and deallocated costs. Estimate monthly and annual savings, then download the breakdown.";
const image = SITE_URL + "/images/og/azure-vm-billing.png";
const toc = [
  { id: "azure-calculator", label: "Calculate your Azure VM costs" },
  { id: "power-state", label: "Check the power state" },
  { id: "cost-example", label: "Compare 30 days of charges" },
  { id: "bill", label: "Trace the remaining cost" },
  { id: "restart", label: "Plan a safe restart" },
];
export default function AzureVMCharges() {
  return <>
    <SEO title="Azure VM Stopped vs Deallocated Cost Calculator | Anrotex" path={path} description={description} type="article"
      image={image} imageAlt="30 days of Azure VM charges at example rates. Stopped costs US$44.60 and deallocated costs US$8.60."
      structuredData={[
        articleSchema({ headline: title, path, description, image, datePublished: "2026-12-16", dateModified: "2026-12-26", reviewed: false }),
        breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Insights", path: "/blog" }, { name: "Azure VM charges", path }]),
      ]} />
    <InsightArticle title={title} eyebrow="Azure costs" published="16 December 2026" updated="26 December 2026" readTime="5 minute read" reviewed={false} toc={toc}
      description="A stopped VM can still cost you money all weekend. Check whether Azure released the machine, then see what you could save by changing its schedule."
      introActions={<a className="inline-flex mt-5 font-semibold underline underline-offset-4" href="#azure-calculator">Calculate your Azure VM costs</a>}
      ctaTitle="Still seeing charges?" ctaDescription="We can trace the cost to a resource and check what your team still needs." ctaHref="/contact?cloud=azure&focus=cost-review" ctaLabel="Discuss an Azure cost review">
      <p><strong>Stopped</strong> means the operating system is off, but Azure still holds the machine’s capacity for you. You keep paying for compute. <strong>Stopped (deallocated)</strong> means Azure has released that capacity. The VM’s compute meter stops, while managed disks and some network resources can still cost money.</p>

      <AzureVmCalculator />

      <h2 id="power-state">Azure VM stopped vs deallocated</h2>
      <p>Open <strong>Virtual machines</strong> in the Azure portal, choose the VM and read its status on the Overview page. A shutdown inside Linux or Windows can leave it allocated. If you use the portal to stop a VM, wait for the operation to finish and check the final state.</p>
      <p>If you use the Azure CLI, check the subscription first. Replace the example names with your resource group and VM. This command reads the current state without changing the machine.</p>
      <pre tabIndex={0} aria-label="Read the VM power state" className="my-6 overflow-x-auto rounded-xl bg-brand-navy p-5 text-sm leading-6 text-brand-off-white"><code>{`az vm get-instance-view --resource-group rg-demo --name vm-test \\
  --query "instanceView.statuses[?starts_with(code, 'PowerState/')].code" \\
  --output tsv`}</code></pre>
      <ul>
        <li><code>PowerState/stopped</code> means compute is still billed.</li>
        <li><code>PowerState/deallocated</code> means VM compute billing has stopped.</li>
      </ul>
      <p>A provisioning status of “Succeeded” tells you the last operation finished. It doesn’t tell you whether the VM is still allocated. If the query returns nothing, check the portal and try again. See <a href="https://learn.microsoft.com/en-us/azure/virtual-machines/states-billing">Microsoft’s power state and billing table</a>.</p>

      <h2 id="cost-example">What does that cost over 30 days?</h2>
      <p>Take one pay-as-you-go test VM in East US. For easy arithmetic, assume US$0.05 per allocated hour, US$5 for the disk over 30 days and US$0.005 an hour for a public IPv4 address you keep. These are example rates. Use your own contract prices for a real estimate.</p>
      <p>That Friday shutdown costs another <strong>US$2.40</strong> in compute if the machine stays allocated for 48 hours. Here’s what happens if it stays off for a full month.</p>
      <div className="overflow-x-auto">
        <table><caption className="text-left">One VM, 720 hours, same disk and IP</caption>
          <thead><tr><th scope="col">Charge</th><th scope="col">Stopped</th><th scope="col">Deallocated</th></tr></thead>
          <tbody>
            <tr><th scope="row">Compute</th><td>US$36.00</td><td>US$0.00</td></tr>
            <tr><th scope="row">Managed disk</th><td>US$5.00</td><td>US$5.00</td></tr>
            <tr><th scope="row">Public IP</th><td>US$3.60</td><td>US$3.60</td></tr>
            <tr><th scope="row">Total</th><td><strong>US$44.60</strong></td><td><strong>US$8.60</strong></td></tr>
          </tbody>
        </table>
      </div>
      <h3>What if the team needs it on weekdays?</h3>
      <p>Eight hours a day for 20 days gives 160 allocated hours. Deallocating for the other 560 hours brings compute down to US$8. The disk and IP add US$8.60. That adds up to US$16.60. <a href="#azure-calculator">Compare your own schedule</a>.</p>
      <p>The calculation excludes backups, snapshots, software, data transfer, tax and discounts. If a reservation or savings plan covers the VM, your payment commitment can continue. Check whether another workload can use that benefit before counting a saving.</p>

      <h2 id="bill">Find the resource behind the remaining charge</h2>
      <ol>
        <li>In Azure Cost Management, open Cost analysis for the subscription. Choose a date range that covers the shutdown and the next full day.</li>
        <li>Group by resource. Find the VM, then look up the disk and public IP by their own resource names. Filtering only to the VM can hide both.</li>
        <li>Check the daily cost by meter. Compare the usage dates with the deallocation time in the Activity log. A charge can appear after the usage occurred.</li>
        <li>Check the backup vault, snapshots and any separately billed network services. Confirm who relies on each resource before changing it.</li>
      </ol>
      <p>If the VM is deallocated today, that tells you nothing about last Saturday. The operation history and dated usage records are what settle the question.</p>

      <h2 id="restart">Can you safely deallocate overnight?</h2>
      <p>Ask who uses the machine after hours. Check scheduled jobs, overnight tests and monitoring first. Verify that important files live on persistent storage. <a href="https://learn.microsoft.com/en-us/azure/virtual-machines/managed-disks-overview#temporary-disk">Temporary disk data can be lost</a>. Confirm how clients will reconnect if an address changes.</p>
      <p>Try the schedule on a nonproduction VM first. Allow time for Azure to find capacity again, then check the application, scheduled jobs and network connections after startup. Compare a full week of charges with the previous week before extending the schedule.</p>
      <p>For help with a specific bill, <TrackedLink to="/azure-consulting#cost-review" eventSource="azure-bill-service" eventName="Service Click">see what an Azure cost review covers</TrackedLink>. If your team runs both clouds, compare the <TrackedLink to="/blog/stopped-ec2-instance-charges" eventName="Article Click" eventSource="azure-bill-aws">charges that remain after stopping an EC2 instance</TrackedLink>.</p>
    </InsightArticle>
  </>;
}
