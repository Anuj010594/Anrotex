import { useState } from "react";
import InsightArticle from "@/components/InsightArticle";
import SEO from "@/components/SEO";
import TrackedLink from "@/components/TrackedLink";
import { articleSchema, breadcrumbSchema, SITE_URL } from "@/lib/seo";
import { createCalculatorTracker } from "@/lib/calculator-analytics";
import { estimateRun } from "@/lib/cloud-run-cost";

const title = "What does one warm Cloud Run instance cost when traffic is quiet?";
const path = "/blog/cloud-run-minimum-instances-cost";
const description = "Use a Cloud Run pricing calculator to compare zero and one minimum instance. Check idle CPU, memory and request charges against your first response time.";
const image = SITE_URL + "/images/og/cloud-run-minimum-instances.png";
const toc = [
  { id: "billing", label: "How idle billing works" },
  { id: "calculator", label: "Compare zero and one" },
  { id: "timing", label: "Measure the first response" },
  { id: "decision", label: "Decide what to keep warm" },
];
const price = (n: number) => "US$" + n.toFixed(2);

function inputError({ hours, requests }: { hours: string; requests: string }) {
  return hours === "" || !Number.isFinite(+hours) || +hours < 0 || +hours > 720
    ? "Enter a value from 0 to 720 hours."
    : requests === "" || !Number.isSafeInteger(+requests) || +requests < 0
      ? "Enter a whole number of requests, starting at zero." : "";
}

function Calculator() {
  const [values, setValues] = useState({ hours: "20", requests: "100000", cpu: 1, memory: 0.5 });
  const [trackUse] = useState(() => createCalculatorTracker("cloud-run-calculator"));
  const { hours, requests, cpu, memory } = values;
  function update<K extends keyof typeof values>(key: K, value: typeof values[K]) {
    const next = { ...values, [key]: value };
    setValues(next);
    trackUse(!inputError(next) && Number(value) !== Number(values[key]));
  }
  const error = inputError(values);
  const cost = error ? null : estimateRun(+hours, +requests, cpu, memory);
  const field = "mt-2 block w-full rounded-md border border-brand-navy/40 bg-white px-3 py-3 text-brand-navy";
  return <div className="not-prose my-8 rounded-2xl border border-brand-navy/20 p-5 md:p-8">
    <fieldset className="grid min-w-0 gap-4 sm:grid-cols-2">
      <legend className="mb-5 text-lg font-semibold">Your 30-day workload in Iowa</legend>
      <label>Active hours<input className={field} id="run-hours" type="number" min="0" max="720" step="any" value={hours} onChange={e => update("hours", e.target.value)} /></label>
      <label>Requests<input className={field} id="run-requests" type="number" min="0" step="1" value={requests} onChange={e => update("requests", e.target.value)} /></label>
      <label>vCPU<select className={field} value={cpu} onChange={e => update("cpu", +e.target.value)}>{[1,2].map(x => <option key={x}>{x}</option>)}</select></label>
      <label>Memory in GiB<select className={field} value={memory} onChange={e => update("memory", +e.target.value)}>{[0.5,1,2].map(x => <option key={x}>{x}</option>)}</select></label>
    </fieldset>
    <div aria-live="polite" className="mt-6">
      {cost ? <>
        <p className="mb-4 text-sm">US dollars at request-based rates before free allowances.</p>
        <dl className="space-y-3 tabular-nums">
          {[["Active CPU and memory", cost.activeCost], ["Requests", cost.requestCost], ["Zero minimum instances", cost.zero], ["One minimum instance", cost.one]].map(([key, val]) =>
            <div key={key} className="flex flex-wrap justify-between gap-2 border-t border-brand-navy/20 pt-3"><dt>{key}</dt><dd>{price(+val)}</dd></div>)}
        </dl>
        <p className="mt-5 font-bold">Extra cost for {Number((720 - Number(hours)).toFixed(4))} idle hours</p>
        <output id="run-premium" className="text-3xl font-semibold">{price(cost.extra)}</output>
      </> : <p role="alert">{error}</p>}
    </div>
  </div>;
}

export default function CloudRunMinimumInstances() {
  return <>
    <SEO title="Cloud Run Minimum Instances Cost Calculator | Anrotex" description={description} path={path} type="article"
      image={image} imageAlt="Cloud Run in Iowa for 30 idle days. One vCPU costs US$6.48 and 512 MiB of memory costs US$3.24 before free allowances."
      structuredData={[
        articleSchema({ headline: title, description, path, image, datePublished: "2026-12-18", dateModified: "2026-12-22", reviewed: false }),
        breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Insights", path: "/blog" }, { name: "Cloud Run costs", path }]),
      ]} />
    <InsightArticle eyebrow="Google Cloud costs" title={title} description="Your API is fast all day. The first call after lunch takes three seconds. Would you pay about ten dollars a month to keep an instance ready?"
      published="18 December 2026" updated="22 December 2026" reviewed={false} readTime="5 minute read" toc={toc}
      ctaTitle="Is the delay worth paying for?" ctaDescription="We can compare cold starts, active time and cost across your Cloud Run services." ctaHref="/contact?cloud=gcp&focus=cost-review" ctaLabel="Discuss a Google Cloud cost review">
      <p>In Iowa, one idle Cloud Run instance with one vCPU and 512 MiB of memory costs <strong>US$9.72 over 30 days</strong> at request-based list prices, before free allowances. With zero minimum instances, idle time costs nothing under the same billing mode.</p>
      <p>The first thing to check is whether an instance startup caused the delay. A slow database connection or a third-party call can leave customers waiting even if you keep a container warm.</p>
      <h2 id="billing">Where does US$9.72 come from?</h2>
      <p>A 30-day month has 2,592,000 seconds. Cloud Run charges for idle CPU and memory on instances kept ready by the minimum setting. For this example, use the <a href="https://cloud.google.com/run/pricing">Iowa (us-central1) list rates</a> in US dollars.</p>
      <ul>
        <li>One idle vCPU at US$0.0000025 a second costs US$6.48.</li>
        <li>Half a GiB at US$0.0000025 per GiB-second costs US$3.24.</li>
        <li>The total is US$9.72. Ten services kept idle with that setup would cost US$97.20.</li>
      </ul>
      <p>With request-based billing, an active vCPU costs US$0.000024 per second. The memory rate stays the same. Requests cost US$0.40 per million. With instance-based billing, a different rate applies throughout the instance’s life. Check your <a href="https://docs.cloud.google.com/run/docs/configuring/min-instances">minimum instance and billing settings</a> before using the estimate.</p>
      <h2 className="scroll-mt-28" id="calculator">Cloud Run pricing calculator</h2>
      <p>Compare the same traffic on one revision with a minimum of zero or one. For a small API active for 20 hours, the difference is the other 700 hours. At 100,000 requests the estimate moves from <strong>US$1.86 to US$11.31</strong>. Keeping the instance warm adds US$9.45.</p>
      <Calculator />
      <p>Comparing several services? <TrackedLink to="/google-cloud-consulting#cost-review" eventName="Service Click" eventSource="cloud-run-calculator-review">See how we review Cloud Run costs</TrackedLink>.</p>
      <p>Use billable active time for one instance, including startup and shutdown. Ten requests can run at the same time. Adding all ten response times would count some seconds more than once. This estimate holds active time constant and assumes no extra instances, overlapping revisions or startup CPU boost.</p>
      <p>The calculator shows cost before discounts, networking, builds, storage and taxes. Google applies monthly free allowances across the billing account. For request-based billing these are based on 180,000 active vCPU-seconds, 360,000 GiB-seconds and two million requests at the Iowa rates. Other services can use that allowance first. Check billing credits before assuming the full amount will appear on your invoice.</p>
      <h2 id="timing">Check the first request after a quiet period</h2>
      <p>Use two test services with the same image, region, memory, CPU and connection settings. Give one a service minimum of zero and the other a minimum of one. Start with an endpoint that reads data without changing it.</p>
      <ol>
        <li>Wait until monitoring confirms the first service has reached zero instances. A few quiet minutes may leave an instance running.</li>
        <li>Send one request to each service from the same location. Record the time to the first byte, the full request time and whether a new container started.</li>
        <li>Repeat immediately. Compare the first and second call. Check the trace for database connection time, application startup and calls to other services.</li>
        <li>Repeat over several quiet periods. Compare how often each service misses your response target. Keep slow requests in the results.</li>
      </ol>
      <p>For a public test endpoint, this command prints connection timing without saving the response body. Replace the example URL with your own read-only endpoint.</p>
      <pre tabIndex={0} className="my-6 overflow-x-auto rounded-xl bg-brand-navy p-5 text-sm leading-6 text-brand-off-white" aria-label="Measure first byte and total time"><code>{`curl --silent --show-error --fail --output /dev/null \\
  --write-out 'First byte %{time_starttransfer}s  Total %{time_total}s\\n' \\
  https://example.com/status`}</code></pre>
      <h2 id="decision">Which service should stay warm?</h2>
      <p>Suppose the extra US$9.45 prevents 300 slow first calls in a month. That’s about three cents per call. If it prevents only three, the same change costs US$3.15 per call. Consider what each wait means to a customer.</p>
      <p>A checkout API may justify the cost. A background report that runs once each night might be fine starting from zero. A minimum of one still allows cold starts when traffic grows or an instance restarts.</p>
      <p>If both test services are slow, follow the request trace before paying for more capacity. See how <TrackedLink to="/google-cloud-consulting" eventName="Service Click" eventSource="cloud-run-costs">Anrotex reviews Google Cloud costs and deployment options</TrackedLink>.</p>
      <p><TrackedLink to="/contact?cloud=gcp&focus=cost-review" eventSource="cloud-run-cost-review">Discuss a Google Cloud cost review</TrackedLink></p>
    </InsightArticle>
  </>;
}
