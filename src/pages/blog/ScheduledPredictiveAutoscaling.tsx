import InsightArticle from "@/components/InsightArticle";
import ScalingReplay from "@/components/ScalingReplay";
import SEO from "@/components/SEO";
import TrackedLink from "@/components/TrackedLink";
import { articleSchema, breadcrumbSchema } from "@/lib/seo";
import scaledObject from "@/content/examples/keda-schedule/scaledobject.json?raw";
import replicaCalculation from "@/content/examples/keda-schedule/replica_targets.py?raw";

const path = "/blog/scheduled-predictive-kubernetes-autoscaling";
const title = "Scheduled and predictive Kubernetes autoscaling";
const description = "Compare scheduled and predictive Kubernetes autoscaling against the same traffic. Simulate an early peak, then try a KEDA Cron and CPU example.";
const codeClass = "mt-6 overflow-x-auto rounded-2xl bg-brand-navy p-5 text-sm leading-6 text-brand-off-white";
const inlineCodeClass = "!bg-transparent !p-0 !text-inherit";
const replicaOutput = `Before the window, quiet: 2 replicas
During the window, quiet: 6 replicas
During the window, busy: 9 replicas
After the window, still busy: 9 replicas
After the window, quiet: 2 replicas`;
const toc = [
  { id: "scaling-comparison", label: "Compare a traffic spike" },
  { id: "choose-a-method", label: "Choose the scaling method" },
  { id: "existing-cluster", label: "Check the existing cluster" },
  { id: "schedule-capacity", label: "Prepare for a known peak" },
  { id: "keda-example", label: "Combine a schedule and CPU" },
  { id: "replica-calculation", label: "Check the replica targets" },
  { id: "try-the-schedule", label: "Try it in a test cluster" },
  { id: "predictive-scaling", label: "Evaluate a forecast" },
  { id: "test-and-recover", label: "Test and recover safely" },
];

export default function ScheduledPredictiveAutoscaling() {
  return <>
    <SEO title="Scheduled & Predictive Kubernetes Autoscaling | Anrotex" description={description} path={path} type="article" structuredData={[
      articleSchema({ headline: title, description, path, datePublished: "2026-11-23", dateModified: "2026-12-22", reviewed: false }),
      breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Insights", path: "/blog" }, { name: "Scheduled and predictive scaling", path }]),
    ]} />
    <InsightArticle eyebrow="Preparing for peak traffic" title={title} description="Should you start more pods at a fixed time or predict demand from past traffic? See how each approach handles an early peak, a sudden spike and a quiet morning."
      introActions={<a href="#scaling-comparison" className="mt-5 inline-flex min-h-11 items-center font-semibold underline underline-offset-4">Compare three ways to scale Kubernetes</a>}
      published="23 November 2026" updated="22 December 2026" readTime="14 minute read" reviewed={false} toc={toc}
      ctaTitle="Prepare your cluster for its next peak." ctaDescription="Review scaling delays, controller settings and capacity limits with a plan your team can test." ctaHref="/contact?focus=kubernetes" ctaLabel="Discuss Kubernetes scaling">

      <ScalingReplay />

      <h2 id="choose-a-method">Choose the method that matches the traffic</h2>
      <p>A pod can only serve requests once it has a node to run on, has downloaded its image and has passed its readiness check. See how to <TrackedLink to="/kubernetes-scaling#scaling-delay" eventName="Service Click" eventSource="scaling-delay-example">measure the delay from scheduling to readiness</TrackedLink> before choosing when to add capacity.</p>
      <div className="overflow-x-auto" role="region" aria-label="Scaling method comparison" tabIndex={0}>
        <table>
          <thead><tr><th scope="col">Method</th><th scope="col">Useful when</th><th scope="col">Main trade-off</th></tr></thead>
          <tbody>
            <tr><th scope="row">Reactive</th><td>Demand changes unexpectedly. Scale from current CPU, queue depth or another useful signal.</td><td>New capacity takes time to become ready after demand arrives.</td></tr>
            <tr><th scope="row">Scheduled</th><td>A known event or business-hours peak has a planned start time.</td><td>The schedule may provision capacity for a peak that does not happen.</td></tr>
            <tr><th scope="row">Predictive</th><td>Demand has a recurring pattern that a forecast can estimate.</td><td>A bad forecast can leave capacity short or create unnecessary cost.</td></tr>
          </tbody>
        </table>
      </div>
      <p>Kubernetes <a href="https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/">Horizontal Pod Autoscaler (HPA)</a> changes replica counts from observed metrics; it does not forecast future demand by itself. <a href="https://kubernetes.io/docs/concepts/cluster-administration/node-autoscaling/">Node autoscaling</a> handles capacity for pods that need somewhere to run. Treat their settings as parts of one capacity plan.</p>

      <h2 id="existing-cluster">Start with the controllers and limits you already have</h2>
      <ol>
        <li><strong>Choose one workload.</strong> Record its current replicas, resource requests, peak traffic and acceptable response time.</li>
        <li><strong>Map who changes each setting.</strong> Include HPA or KEDA, Cluster Autoscaler or Karpenter, deployment tools and scheduled jobs. Avoid two independent controllers writing the same replica or node count.</li>
        <li><strong>Measure readiness time.</strong> Observe demand detection, node launch, image download, application startup and readiness checks. Use repeated measurements, including slower starts.</li>
        <li><strong>Check the ceiling.</strong> Confirm replica limits, node limits, subnet capacity and the database or queue capacity the workload needs.</li>
        <li><strong>Record the recovery configuration.</strong> Save the working settings and agree who can stop the rollout.</li>
      </ol>
      <p>Use the <TrackedLink to="/blog/cluster-autoscaling-limits-quotas" eventName="Article Click" eventSource="scheduled-scaling-quota-check">cluster limits and quotas checklist</TrackedLink> before increasing the planned maximum. An earlier start does not overcome an exhausted quota or a full subnet.</p>

      <h2 id="schedule-capacity">Prepare both pods and nodes for a known peak</h2>
      <p>KEDA’s <a href="https://keda.sh/docs/2.21/scalers/cron/">Cron scaler</a> defines a time window, timezone and desired replica count. During that window, the scheduled value can act as a floor alongside other scaling triggers. It is a pod-scaling setting, not a node reservation.</p>
      <p>If you use KEDA, bring the schedule and live demand triggers into the same agreed configuration. Review <a href="https://keda.sh/docs/2.21/concepts/scaling-deployments/#transferring-ownership-of-an-existing-hpa">ownership of the existing HPA</a> before moving it; do not leave a separate HPA competing for the same workload. Set minimum and maximum replicas for the application and verify the behaviour outside the scheduled window.</p>

      <h3>Example: a weekday peak at 09:00</h3>
      <p>Suppose a test environment takes up to eight minutes to add nodes and make the application ready. A starting schedule could prepare extra replicas at 08:45, leaving seven minutes for variation. These times are planning inputs to test against your own startup measurements.</p>
      <ol className="!list-none !pl-0 !space-y-0 grid gap-4 sm:grid-cols-2" aria-label="Example scaling timeline">
        {[
          ["08:45", "Raise the planned replica floor. Pods that cannot fit give the node autoscaler work to place."],
          ["Before 09:00", "Confirm enough pods are ready and serving healthy responses. Check new nodes and dependencies too."],
          ["During the peak", "Let live demand request more replicas within the tested limits. Watch errors, latency and pending pods."],
          ["After the peak", "Let demand fall before removing spare capacity. Check ongoing requests and jobs before scaling down."],
        ].map(([time, text]) => <li key={time} className="rounded-2xl border border-brand-navy/15 bg-brand-stone/40 p-5"><strong className="text-lg">{time}</strong><p className="!mb-0 !mt-2">{text}</p></li>)}
      </ol>
      <p>Choose the timezone your traffic follows and test daylight-saving changes, weekends and holidays. Set an alert for insufficient ready capacity before the event, so the team has time to respond.</p>
      <p>If you reserve extra node capacity separately, give that change a single owner and a tested removal process. AWS warns against directly changing <a href="https://docs.aws.amazon.com/eks/latest/APIReference/API_NodegroupScalingConfig.html">a managed node group’s desired size while Cluster Autoscaler controls it</a>. A second schedule that repeatedly resets that value can conflict with the autoscaler.</p>

      <h2 id="keda-example">KEDA example: six replicas before the morning peak</h2>
      <p>This configuration keeps at least two replicas running, asks for at least six from 08:45 to 18:00 on weekdays in New York, and allows CPU demand to request more, up to twelve. When the window closes, CPU demand can still keep the application above two replicas.</p>
      <p>Use a test Deployment named <code>checkout</code> in the <code>scaling-test</code> namespace. It needs KEDA, a working Kubernetes Metrics Server and CPU requests on every container. For example, with a total CPU request of <code>100m</code> per pod, the 60% target represents an average of <code>60m</code> per pod. Check the <a href="https://keda.sh/docs/2.21/scalers/cpu/">CPU scaler prerequisites</a> for your cluster.</p>
      <p>Keep the schedule and CPU trigger in this one ScaledObject so KEDA creates one HPA. Do not apply it to a Deployment already controlled by a separate HPA. Save the following as <code>scaledobject.json</code> and read our <a href="/downloads-policy">code usage and safe-use terms</a> before trying it.</p>
      <pre className={codeClass} aria-label="KEDA weekday schedule with CPU scaling" tabIndex={0}><code className={inlineCodeClass}>{scaledObject}</code></pre>
      <p>The six-replica setting is a minimum during the window, not a cap. KEDA scales pods; it does not reserve nodes. If the cluster has no room for six pods, some may remain Pending even though the HPA asks for six.</p>
      <p><code>America/New_York</code> follows daylight-saving changes. The UTC time of the schedule therefore changes during the year. A weekday schedule also runs on weekday public holidays. Choose times that match your traffic and test exceptions before relying on the schedule.</p>

      <h2 id="replica-calculation">Check what changes before, during and after the window</h2>
      <p>The <a href="https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/#algorithm-details">HPA CPU calculation</a> starts with the current replicas multiplied by measured CPU usage divided by the target, rounded up. Six replicas at 90% CPU against a 60% target give <code>ceil(6 × 90 / 60) = 9</code>. Nine is above the scheduled minimum of six, so CPU demand wins.</p>
      <div className="overflow-x-auto" role="region" aria-label="Replica targets before during and after the schedule" tabIndex={0}>
        <table>
          <thead><tr><th scope="col">Situation</th><th scope="col">Current replicas</th><th scope="col">Average CPU</th><th scope="col">Calculated target</th></tr></thead>
          <tbody>
            <tr><th scope="row">Before the window, quiet</th><td>2</td><td>30%</td><td>2</td></tr>
            <tr><th scope="row">During the window, quiet</th><td>2</td><td>30%</td><td>6</td></tr>
            <tr><th scope="row">During the window, busy</th><td>6</td><td>90%</td><td>9</td></tr>
            <tr><th scope="row">After the window, still busy</th><td>6</td><td>90%</td><td>9</td></tr>
            <tr><th scope="row">After the window, quiet</th><td>6</td><td>10%</td><td>2</td></tr>
          </tbody>
        </table>
      </div>
      <p>Each row shows a separate replica calculation with healthy CPU measurements. Actual changes also depend on small metric variations, missing measurements and limits on how quickly Kubernetes adds or removes replicas. The five-minute scale-down setting retains recent higher recommendations, so closing the window does not immediately remove pods. Check readiness and timing with the cluster steps below.</p>
      <p>To repeat the calculation on your computer, save this as <code>replica_targets.py</code> beside <code>scaledobject.json</code>. It uses Python 3 and reads only that local file. It does not connect to Kubernetes or AWS.</p>
      <details className="mt-6 rounded-2xl border border-brand-navy/15 p-5">
        <summary className="cursor-pointer font-semibold">View the replica calculation</summary>
        <pre className={codeClass} aria-label="Python replica target calculation" tabIndex={0}><code className={inlineCodeClass}>{replicaCalculation}</code></pre>
      </details>
      <pre className={codeClass} aria-label="Run the replica calculation" tabIndex={0}><code className={inlineCodeClass}>python3 replica_targets.py</code></pre>
      <p>Running the calculation produces:</p>
      <pre className={codeClass} aria-label="Replica calculation output" tabIndex={0}><code className={inlineCodeClass}>{replicaOutput}</code></pre>

      <h2 id="try-the-schedule">Try the schedule in a test cluster</h2>
      <p>Choose a separate test cluster with enough spare capacity and a test application whose replica count you can change. Replace <code>your-test-context</code> below with that cluster’s context name. Every command names the context and namespace explicitly.</p>
      <pre className={codeClass} aria-label="Check the test workload and existing autoscalers" tabIndex={0}><code className={inlineCodeClass}>{`TEST_CONTEXT=your-test-context
kubectl --context="$TEST_CONTEXT" -n scaling-test get deployment checkout
kubectl --context="$TEST_CONTEXT" -n scaling-test get hpa,scaledobject
kubectl --context="$TEST_CONTEXT" -n scaling-test top pods`}</code></pre>
      <p>Check that the Deployment is healthy, CPU measurements are available and no existing autoscaler targets it. Save the original replica count. In a copy of the configuration, set the start and end to a short window later today in the chosen timezone. Leave enough time before the window to see the two-replica baseline.</p>
      <pre className={codeClass} aria-label="Validate and apply the test schedule" tabIndex={0}><code className={inlineCodeClass}>{`kubectl --context="$TEST_CONTEXT" -n scaling-test apply --dry-run=server -f scaledobject.json
kubectl --context="$TEST_CONTEXT" -n scaling-test apply -f scaledobject.json
kubectl --context="$TEST_CONTEXT" -n scaling-test get hpa checkout-schedule --watch`}</code></pre>
      <p>The dry run validates the configuration against the cluster without saving it. The next command creates the scaler and changes the test application’s replica count. In another terminal, use the same context to watch <code>deployment checkout</code> and its ready replicas.</p>
      <ol>
        <li><strong>Before the window:</strong> with low CPU usage and healthy metrics, confirm the workload settles at two replicas.</li>
        <li><strong>At the start:</strong> confirm the target rises to at least six. Record how long all six take to become Ready and check that the application still responds correctly.</li>
        <li><strong>During the window:</strong> use a controlled load test within an agreed limit. Confirm CPU can request more than six replicas, with a maximum of twelve.</li>
        <li><strong>After the window:</strong> keep some load running to check that the workload does not drop straight to two. Then stop the load and watch it return toward two after the scale-down waiting period.</li>
      </ol>
      <p>If scaling stalls, inspect the HPA conditions and pod events. Missing CPU data must not be treated as quiet traffic. Pending pods can indicate insufficient node capacity, quota limits or scheduling constraints. Measure node startup and application readiness separately from the replica target.</p>
      <p>To end this trial, delete only the ScaledObject you created, wait for its generated HPA to be removed, and restore the test Deployment’s original replica count. Leave unrelated controllers and namespaces in place. Apply the same checks to an early peak, a missed metric and a delayed node before using the schedule for customer traffic.</p>

      <h2 id="predictive-scaling">Evaluate a forecast before letting it change capacity</h2>
      <p>In the <a href="#scaling-comparison">checkout simulation</a>, an eight-minute startup and a 09:00 peak give both the schedule and the forecast enough time. The forecast leaves 24 spare pod minutes across the hour, compared with 88 for the schedule. Move that peak ten minutes earlier and the forecast falls short for nine minutes. The schedule falls short for three.</p>
      <p>Before using a forecast, run it alongside your current settings without letting it change the replica count. Compare what it predicted with what you needed, including days when traffic arrived early or never rose.</p>
      <h3>How to compare the three methods on your own cluster</h3>
      <p>Use a separate test environment and the same application version, node sizes and starting capacity for every run. Base the forecast on earlier days. Keep the day you want to test out of that history.</p>
      <ol>
        <li>Repeat the same request pattern with live scaling alone, then with the schedule and finally with the forecast. Keep the live scaling rule in every run.</li>
        <li>Record when extra pods were requested, when they became ready and when the first slow or failed request appeared. Compare error counts and the response time below which 95% of requests finished.</li>
        <li>Count spare pods each minute and check the hours billed for the nodes. Removing spare pods only reduces node costs if the cluster can also release capacity.</li>
      </ol>
      <p>AWS <a href="https://docs.aws.amazon.com/autoscaling/ec2/userguide/predictive-scaling-policy-overview.html">EC2 predictive scaling</a> supports a forecast-only mode. It targets Auto Scaling groups, so it is not a drop-in Kubernetes pod autoscaler. Do not attach an additional node-count controller to a group already managed by Cluster Autoscaler without designing how ownership will work.</p>
      <p>For a Kubernetes forecasting integration, check the supported versions, metric source and behaviour when a prediction is late or missing. Keep a tested baseline, a capacity ceiling and live demand scaling. Decide in advance when poor forecasts should disable prediction and return the workload to its previous settings.</p>

      <h2 id="test-and-recover">Test early peaks, missing signals and scale-down</h2>
      <p>Run a controlled trial in a test environment before changing production. Agree traffic levels, spending limits and pass criteria with the workload owner.</p>
      <ul>
        <li><strong>Traffic arrives early:</strong> check whether the current baseline and live scaling protect response time.</li>
        <li><strong>The peak is larger or longer:</strong> check whether extra replicas and nodes fit within the tested limits.</li>
        <li><strong>The metric or schedule fails:</strong> confirm the remaining capacity and alert behaviour.</li>
        <li><strong>A node cannot launch:</strong> check that the team can identify the failure without waiting for user reports.</li>
        <li><strong>Traffic falls:</strong> check that removing capacity does not interrupt active requests or long-running jobs.</li>
      </ul>
      <p>A <a href="https://kubernetes.io/docs/concepts/workloads/pods/disruptions/">PodDisruptionBudget</a> limits certain voluntary disruptions, but it does not protect against every failure or control a workload’s replica scale-down. Review application shutdown, workload scaling and node disruption separately.</p>
      <p>If the trial misses the agreed response-time or error limits, stop the new schedule or forecast and restore the previous scaling configuration. Confirm healthy capacity before removing extra nodes. Record the result so the next change starts from evidence.</p>
      <p>For the underlying resource and HPA settings, read the <TrackedLink to="/blog/kubernetes-scaling-best-practices" eventName="Article Click" eventSource="scheduled-scaling-foundations">Kubernetes scaling guide</TrackedLink>. For help applying this to an existing cluster, <TrackedLink to="/kubernetes-scaling#review-scope" eventName="Service Click" eventSource="scheduled-scaling-service">see our Kubernetes review</TrackedLink> or <TrackedLink to="/contact?focus=kubernetes" eventSource="scheduled-scaling-enquiry">tell us about your next traffic peak</TrackedLink>.</p>
    </InsightArticle>
  </>;
}
