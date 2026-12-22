import ServiceHero from "@/components/ServiceHero";
import { ArrowRightIcon as ArrowRight, CheckIcon as Check } from "@phosphor-icons/react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SEO from "@/components/SEO";
import TrackedLink from "@/components/TrackedLink";
import { breadcrumbSchema, serviceSchema } from "@/lib/seo";

const description = "Kubernetes consulting for Amazon EKS, Azure AKS and Google Kubernetes Engine. Check scaling delays, resource requests and costs with a scoped cluster review.";
const reviewAreas = [
  ["Workload requests and limits", "Compare configured CPU and memory with usage, throttling, restarts and peak demand. Identify changes that need workload testing before rollout."],
  ["Autoscaling and metrics", "Review HPA targets, metric availability, replica bounds and stabilization. Check how VPA recommendations or updates interact with workload scaling where VPA is installed."],
  ["Node capacity and placement", "Review node pools, Cluster Autoscaler or Karpenter settings where used, scheduling constraints, provisioning delays and idle requested capacity."],
  ["Availability during change", "Review readiness and startup probes, termination, rollout settings and disruption budgets alongside application and dependency limits."],
  ["Observability and response", "Connect scaling events to latency, errors, queue depth and pending pods. Identify missing signals and runbook steps needed to diagnose the next incident."],
  ["Cost and validation", "Relate node and workload costs to demand. Separate potential savings from changes that could reduce reliability, and define checks for proposed adjustments."],
];
const outputs = [
  ["Prioritized findings", "Each finding identifies the affected workload, supporting evidence, operational risk and recommended next action."],
  ["A workload-specific plan", "Recommended configuration changes, the order to test them, and any issues that need further investigation."],
  ["Testing and team handover", "A validation checklist covering scaling response, readiness, service health and cost, with a walkthrough for the engineers operating the cluster."],
];
const faqs = [
  ["What is included in a Kubernetes cluster review?", "We agree the clusters and workloads in scope, then review resource settings, autoscaling, node capacity, availability controls, observability and relevant costs. The output is a prioritized findings report and validation plan. Production implementation is scoped separately."],
  ["What information and access do you need?", "Discovery can begin with redacted manifests, architecture diagrams, incident examples and dashboard exports. A deeper review may need agreed read-only cluster, metrics and cloud billing access. Do not send kubeconfig files, tokens or secrets through the enquiry form."],
  ["Can you fix HPA issues or reduce EKS costs?", "We investigate the connection between resource requests, metrics, replica changes, scheduling and node capacity. Recommendations may address HPA, VPA, node provisioning or workload sizing. We estimate potential savings from your workload demand and reliability requirements."],
  ["Do you support production clusters across different clouds?", "Yes. We work with production Kubernetes on AWS, Google Cloud and Azure. The review is scoped to the cluster version, managed services and controllers you actually run. Platform upgrades or migrations require their own agreed scope."],
  ["How do implementation, pricing and ongoing support work?", "The initial consultation is free. Review pricing and timing depend on workload count, evidence availability and complexity. Implementation includes an agreed test and recovery plan. Ongoing monitoring, incident response and further changes are separate commitments."],
];

export default function KubernetesScaling() {
  return (
    <>
      <SEO title="Kubernetes Consulting & Autoscaling Services | Anrotex" description={description} path="/kubernetes-scaling" structuredData={[
        serviceSchema({ name: "Kubernetes Consulting and Scaling Services", description, path: "/kubernetes-scaling", serviceType: "Kubernetes consulting and optimization" }),
        breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: "Kubernetes Scaling", path: "/kubernetes-scaling" }]),
      ]} />
      <Navbar />
      <main id="main-content" tabIndex={-1} className="service-studio-page text-brand-navy">
        <ServiceHero service="kubernetes" />
        <section className="provider-context">
          <div className="service-studio-inner">
            <h2>Why are pods still waiting for a node?</h2>
            <p>Start with the scheduling event and compare the pod’s resource requests with available capacity. For Azure Kubernetes Service (AKS) on <TrackedLink to="/azure-consulting" eventName="Service Click" eventSource="kubernetes-azure">Microsoft Azure</TrackedLink>, check node pool limits and regional VM quota. For Google Kubernetes Engine (GKE) on <TrackedLink to="/google-cloud-consulting" eventName="Service Click" eventSource="kubernetes-google-cloud">Google Cloud</TrackedLink>, check where the pool can grow and whether the subnet has enough addresses. For AKS and GKE cost optimization, compare requests with peak use before reducing capacity.</p>
          </div>
        </section>
        <section className="border-y border-brand-navy/10 bg-brand-stone/50 px-6 py-16"><div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2 md:gap-16"><div><h2 className="text-3xl font-bold tracking-tight">When a cluster review helps</h2><p className="mt-4 leading-relaxed text-brand-teal">For engineering teams running production workloads whose scaling behavior, reliability or infrastructure spend needs investigation.</p></div><ul className="space-y-4">{["HPA adds replicas, but new pods stay pending or unready.", "Latency or errors increase during traffic bursts or deployments.", "Nodes remain expensive while workloads use little of the reserved capacity.", "Autoscaling changes are hard to explain or keep reversing."].map(item => <li key={item} className="flex gap-3 leading-relaxed"><Check className="mt-1 h-5 w-5 shrink-0 text-brand-teal" aria-hidden="true" />{item}</li>)}</ul></div></section>
        <section id="scaling-delay" aria-labelledby="delay-heading" className="scroll-mt-28 px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <h2 id="delay-heading" className="max-w-3xl text-3xl font-bold tracking-tight md:text-4xl">Why did four extra pods take three minutes to serve traffic?</h2>
            <p className="mt-5 max-w-3xl leading-relaxed">Suppose your checkout service needs six pods for a sale. Two are running when the horizontal pod autoscaler requests four more. Here’s how we’d trace the delay in a load test.</p>
            <ol className="my-8 grid gap-6 md:grid-cols-3">
              {[
                ["09:00", "Four pods are pending", "The scheduler reports insufficient CPU. Each pod requests one CPU, but no eligible node has a full CPU left to allocate. Check requests and node limits before raising the replica count."],
                ["09:02", "A new node accepts the pods", "The node has room for all four pods. Compare the time each pod was created with the time it was scheduled. Here, waiting for capacity took two minutes."],
                ["09:03", "All six pods are ready", "The image pull, startup and readiness checks took another minute. Compare the scheduled and ready timestamps to separate this minute from the wait for a node."],
              ].map(([time, title, detail]) => <li key={time} className="border-t border-brand-navy/30 pt-4">
                <time className="text-sm font-bold tabular-nums">{time}</time>
                <h3 className="my-3 text-xl font-bold">{title}</h3>
                <p className="leading-relaxed">{detail}</p>
              </li>)}
            </ol>
            <p className="max-w-3xl leading-relaxed">For a predictable peak, we’d test adding node capacity before the sale. Replay the same traffic and compare time to six ready pods, 95th percentile response time, errors and extra node minutes. Keep the change only if it meets your response time and cost limits.</p>
            <div className="mt-6 flex flex-wrap gap-6 font-semibold underline underline-offset-4">
              <TrackedLink to="/blog/scheduled-predictive-kubernetes-autoscaling#scaling-comparison" eventName="Article Click" eventSource="cluster-delay-simulation">Try an early traffic peak</TrackedLink>
              <TrackedLink to="/contact?focus=kubernetes" eventSource="cluster-delay-review">Discuss a cluster review</TrackedLink>
            </div>
          </div>
        </section>
        <section id="review-scope" className="scroll-mt-24 px-6 py-20 md:py-24"><div className="mx-auto max-w-6xl"><h2 className="text-3xl font-bold tracking-tight md:text-4xl">What we review</h2><p className="mt-5 max-w-3xl leading-relaxed text-brand-teal">The scope follows your symptoms and the controllers you operate. We agree the environments and representative workloads before collecting evidence.</p><div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">{reviewAreas.map(([title, text]) => <article key={title} className="rounded-3xl border border-brand-navy/10 p-6"><h3 className="text-xl font-bold">{title}</h3><p className="mt-3 leading-relaxed text-brand-teal">{text}</p></article>)}</div></div></section>
        <section className="bg-brand-mint/40 px-6 py-20"><div className="mx-auto max-w-6xl"><h2 className="text-3xl font-bold tracking-tight md:text-4xl">What your team receives</h2><div className="mt-10 grid gap-8 md:grid-cols-3">{outputs.map(([title, text]) => <article key={title} className="border-t border-brand-navy/20 pt-6"><h3 className="text-xl font-bold">{title}</h3><p className="mt-3 leading-relaxed text-brand-teal">{text}</p></article>)}</div></div></section>
        <section className="px-6 py-20"><div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2"><div><h2 className="text-3xl font-bold tracking-tight">What to share before a review</h2><p className="mt-5 leading-relaxed text-brand-teal">Share the cloud provider, Kubernetes version, approximate workload count and one recurring symptom. Useful discovery material includes redacted manifests, a recent incident timeline, scaling graphs and workload cost reports.</p><p className="mt-4 leading-relaxed text-brand-teal">We agree read-only access where needed for the review. Keep credentials, tokens and kubeconfig files out of the contact form.</p></div><div className="rounded-3xl bg-brand-stone/50 p-7"><h2 className="text-2xl font-bold">Implementation and ongoing support</h2><p className="mt-4 leading-relaxed text-brand-teal">The review provides findings and a plan. Production changes, load generation, node drains, upgrades and migrations require an agreed implementation scope and recovery procedure.</p><p className="mt-4 leading-relaxed text-brand-teal">For implementation, validate representative workloads in a test environment, agree service health thresholds, and roll out changes in controlled steps. Continuous monitoring and incident response are scoped separately.</p></div></div></section>
        <section className="border-y border-brand-navy/10 px-6 py-16"><div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-2"><article><h2 className="text-2xl font-bold">Work through an autoscaling example</h2><p className="mt-4 leading-relaxed text-brand-teal">Our Kubernetes guide explains a replica calculation, an HPA manifest, troubleshooting commands and a validation checklist.</p><TrackedLink to="/blog/kubernetes-scaling-best-practices" eventName="Article Click" eventSource="kubernetes-guide" className="mt-5 inline-flex font-bold underline underline-offset-4">Read the Kubernetes scaling guide</TrackedLink><div className="mt-5 flex flex-col items-start gap-4"><TrackedLink to="/blog/cluster-autoscaling-limits-quotas" eventName="Article Click" eventSource="kubernetes-quotas-guide" className="font-bold underline underline-offset-4">Check cluster autoscaling limits and quotas</TrackedLink><TrackedLink to="/blog/scheduled-predictive-kubernetes-autoscaling" eventName="Article Click" eventSource="kubernetes-schedule-guide" className="font-bold underline underline-offset-4">Plan scheduled and predictive scaling</TrackedLink></div></article><article><h2 className="text-2xl font-bold">Connect cluster changes with wider infrastructure</h2><p className="mt-4 leading-relaxed text-brand-teal">EKS spend may be one part of a broader cloud bill. Release workflows and Terraform may also need attention.</p><div className="mt-5 flex flex-col items-start gap-4"><TrackedLink to="/aws-cost-optimization" eventName="Service Click" eventSource="kubernetes-related" className="font-bold underline underline-offset-4">Explore the AWS cost audit</TrackedLink><TrackedLink to="/devops-consulting" eventName="Service Click" eventSource="kubernetes-related" className="font-bold underline underline-offset-4">See the broader DevOps engagement</TrackedLink></div></article></div></section>
        <section className="px-6 py-20"><div className="mx-auto max-w-4xl"><h2 className="text-3xl font-bold tracking-tight">Questions before a cluster review</h2><div className="mt-8 divide-y divide-brand-navy/15">{faqs.map(([question, answer]) => <details key={question} className="py-5"><summary className="cursor-pointer text-lg font-bold marker:text-brand-teal">{question}</summary><p className="mt-4 leading-relaxed text-brand-teal">{answer}</p></details>)}</div></div></section>
        <section className="bg-brand-navy px-6 py-20 text-brand-off-white"><div className="mx-auto max-w-4xl text-center"><h2 className="text-3xl font-bold tracking-tight md:text-4xl">Turn a scaling symptom into a testable plan.</h2><p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-brand-stone">Tell us what happens when demand changes, what your team has tried and what a successful outcome would look like.</p><TrackedLink to="/contact?focus=kubernetes" eventSource="kubernetes-footer" className="mt-8 inline-flex items-center gap-2 rounded-full bg-brand-yellow px-7 py-4 font-bold text-brand-navy hover:bg-brand-off-white">Discuss a cluster review <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" /></TrackedLink></div></section>
      </main>
      <Footer />
    </>
  );
}
