import InsightArticle from "@/components/InsightArticle";
import SEO from "@/components/SEO";
import TrackedLink from "@/components/TrackedLink";
import { articleSchema, breadcrumbSchema } from "@/lib/seo";
import configuration from "@/content/examples/terraform-drift/main.tf?raw";
import example from "@/content/examples/terraform-drift/run_example.py?raw";
import beforePlan from "@/content/examples/terraform-drift/before.txt?raw";
import afterPlan from "@/content/examples/terraform-drift/after.txt?raw";
import afterRefreshPlan from "@/content/examples/terraform-drift/after-refresh.txt?raw";
import testResult from "@/content/examples/terraform-drift/result.txt?raw";

const path = "/blog/terraform-aws-console-changes";
const title = "Terraform drift: why AWS console changes get reversed";
const description = "Detect Terraform drift in AWS, understand refresh-only plans and keep intentional console changes. Includes tested examples and before-and-after output.";
const toc = [
  { id: "why-it-happens", label: "Why the change comes back" },
  { id: "read-the-plan", label: "Detect Terraform drift" },
  { id: "refresh-is-not-a-fix", label: "What refreshing state does" },
  { id: "keep-the-change", label: "Keep an intentional change" },
  { id: "try-the-example", label: "Run the example yourself" },
  { id: "ignore-changes", label: "When ignoring changes fits" },
  { id: "before-next-release", label: "Check before the next release" },
];
const codeClass = "mt-6 overflow-x-auto rounded-2xl bg-brand-navy p-5 text-sm leading-6 text-brand-off-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-teal";
const inlineCodeClass = "!bg-transparent !p-0 !text-inherit";

export default function TerraformAWSDrift() {
  return <>
    <SEO title="Terraform Drift in AWS: Keep Your Console Changes | Anrotex" description={description} path={path} type="article" structuredData={[
      articleSchema({ headline: title, description, path, datePublished: "2026-12-03", dateModified: "2026-12-03", reviewed: false }),
      breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Insights", path: "/blog" }, { name: "Terraform and AWS changes", path }]),
    ]} />
    <InsightArticle eyebrow="Terraform and AWS" title={title}
      description="A change made in the AWS console can disappear during the next Terraform run. Here is how to spot the reversal and keep the change you meant to make."
      published="3 December 2026" updated="3 December 2026" readTime="9 minute read" reviewed={false} toc={toc}
      ctaTitle="Know what your next Terraform run will change."
      ctaDescription="Tell us what changed in AWS and which resources are affected. We can agree a review of your configuration and the next steps."
      ctaHref="/contact?focus=devops" ctaLabel="Discuss your Terraform setup">

      <p>You increase a Lambda function’s timeout in the AWS console. The function starts working again. Later, Terraform proposes putting the old timeout back.</p>
      <p>The fix reached AWS, but it never reached the code that manages it. This is <strong>Terraform configuration drift</strong>: the resource’s settings no longer match the intended configuration.</p>
      <p>The same problem can affect a resource tag, an instance setting or a network rule. Before applying a plan, decide whether the manual change should stay. A successful command is not enough to tell you that the right setting will survive.</p>

      <h2 id="why-it-happens">Why Terraform wants the old value back</h2>
      <p>There are three things to compare:</p>
      <ul>
        <li><strong>Configuration:</strong> the settings written in your Terraform files and supplied variables.</li>
        <li><strong>State:</strong> Terraform’s saved record of the resources it manages.</li>
        <li><strong>The running resource:</strong> the settings currently returned by AWS.</li>
      </ul>
      <p>A normal plan reads the managed resources and works out what must change to match the configuration. If the code still contains the old value, Terraform can propose restoring it. <code>terraform plan</code> shows the proposal; it does not apply those resource changes.</p>
      <p>This is the behaviour described in <a href="https://developer.hashicorp.com/terraform/cli/commands/plan">HashiCorp’s planning documentation</a>. It depends on the resource, the attribute and who manages that setting. Terraform does not discover every unmanaged resource in an AWS account.</p>

      <h2 id="read-the-plan">Detect Terraform drift before the next apply</h2>
      <p>Our example creates a VPC in <a href="https://docs.getmoto.org/en/latest/docs/server_mode.html">Moto, an AWS simulator running on your computer</a>. Terraform sets its <code>Owner</code> tag to <code>platform</code>. A Python call then changes the tag to <code>on-call</code>, outside Terraform, just as a console edit would.</p>
      <p>We ran the example with Terraform 1.15.8, AWS provider 6.70.0 and Moto 5.2.6. The output below comes from that local run. No AWS account is needed for this exercise.</p>
      <p>The next normal plan proposes one update:</p>
      <pre className={codeClass} aria-label="Terraform plan before updating the configuration" tabIndex={0}><code className={inlineCodeClass}>{beforePlan}</code></pre>
      <p>Read the direction of the <code>Owner</code> change: <code>on-call</code> is the current value, and <code>platform</code> is what Terraform proposes. Applying this plan would undo the tag edit. The VPC would be updated in place, not replaced.</p>
      <p>In a real environment, inspect the entire plan. Stop and investigate any unexpected deletion or replacement, even if the change you intended was small.</p>

      <h2 id="refresh-is-not-a-fix">What Terraform refresh-only updates</h2>
      <p><code>terraform plan -refresh-only</code> previews changes to Terraform’s records. Applying a refresh-only plan saves those observations without changing the managed resource to match the code. It does not rewrite your <code>.tf</code> files.</p>
      <h3>“Objects have changed outside of Terraform”</h3>
      <p>This message means Terraform detected a difference from its saved record. It does not mean the change is wrong. Our refresh-only plan reports the tag moving from <code>platform</code> to <code>on-call</code>, which is the change we made outside Terraform. A normal plan then answers a different question: what must change to match the code?</p>
      <figure className="my-8 rounded-2xl border border-brand-navy/20 bg-brand-stone/30 p-5 md:p-7">
        <figcaption className="font-bold text-brand-navy">After refreshing state, the code still asks for the old tag.</figcaption>
        <div className="mt-6 grid gap-4 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
          <div className="rounded-xl border border-brand-navy/25 p-4"><p className="!m-0 !text-sm font-bold">Terraform code</p><p className="!mb-0 !mt-3 !text-base">Owner:<br /><strong>platform</strong></p></div>
          <span className="mx-auto text-2xl font-bold" aria-hidden="true">≠</span>
          <div className="rounded-xl border border-brand-navy/25 p-4"><p className="!m-0 !text-sm font-bold">Saved state</p><p className="!mb-0 !mt-3 !text-base">Owner:<br /><strong>on-call</strong></p></div>
          <span className="mx-auto text-2xl font-bold" aria-hidden="true">=</span>
          <div className="rounded-xl border border-brand-navy/25 p-4"><p className="!m-0 !text-sm font-bold">Running resource</p><p className="!mb-0 !mt-3 !text-base">Owner:<br /><strong>on-call</strong></p></div>
        </div>
        <p className="!mb-0 !mt-5 !text-base">State now records the manual edit. The next normal plan still compares that value with <strong>platform</strong> in the code.</p>
      </figure>
      <p>We checked this too: after applying the refresh-only plan, the saved tag was <code>on-call</code>, the configuration file was unchanged, and the next normal plan still proposed the reversal.</p>
      <details className="my-6 rounded-2xl border border-brand-navy/20 p-5">
        <summary className="cursor-pointer font-bold text-brand-navy">See the plan after refreshing state</summary>
        <pre className={codeClass} tabIndex={0}><code className={inlineCodeClass}>{afterRefreshPlan}</code></pre>
      </details>
      <p>HashiCorp’s <a href="https://developer.hashicorp.com/terraform/tutorials/state/resource-drift">resource drift walkthrough</a> explains the same distinction. Do not treat a refresh-only apply as approval to run a normal apply afterwards.</p>

      <h2 id="keep-the-change">Keep manual AWS changes in Terraform</h2>
      <p>First confirm that the new value is intentional and belongs in the configuration. In this example, we want <code>on-call</code> to stay. Change the tag in the resource definition:</p>
      <pre className={codeClass} aria-label="Configuration that keeps the new owner tag" tabIndex={0}><code className={inlineCodeClass}>{`tags = {
  Name  = "terraform-drift-example"
  Owner = "on-call"
}`}</code></pre>
      <p>A fresh normal plan now reports:</p>
      <pre className={codeClass} aria-label="Terraform plan after updating the configuration" tabIndex={0}><code className={inlineCodeClass}>{afterPlan}</code></pre>
      <p>The example also reads the VPC again to confirm that the tag is still <code>on-call</code>. No resource update is needed to keep it.</p>
      <p>If your value comes from a variable, module or environment-specific file, update its actual source. If the manual change was wrong, review a plan to restore the intended value instead. Newly created resources that Terraform does not already manage may need configuration and an import; refreshing state does not import them automatically.</p>

      <h2 id="try-the-example">Run the example on your computer</h2>
      <p>You need Python 3.10 or later and Terraform. The commands below use macOS or Linux. Start in a new directory. The test runs a temporary local server, uses dummy credentials and creates a simulated VPC. It does not deploy an application or use your AWS profile.</p>
      <p>Save the two files below as <code>main.tf</code> and <code>run_example.py</code> in that directory. The code is available for learning and evaluation under our <TrackedLink to="/downloads-policy" eventName="Article Click" eventSource="terraform-drift-code-terms">sample code terms</TrackedLink>.</p>
      <details className="my-6 rounded-2xl border border-brand-navy/20 p-5">
        <summary className="cursor-pointer font-bold text-brand-navy">main.tf</summary>
        <pre className={codeClass} aria-label="Complete local Terraform configuration" tabIndex={0}><code className={inlineCodeClass}>{configuration}</code></pre>
      </details>
      <details className="my-6 rounded-2xl border border-brand-navy/20 p-5">
        <summary className="cursor-pointer font-bold text-brand-navy">run_example.py</summary>
        <pre className={codeClass} aria-label="Complete Terraform drift example and checks" tabIndex={0}><code className={inlineCodeClass}>{example}</code></pre>
      </details>
      <pre className={codeClass} aria-label="Install the simulator and run the example" tabIndex={0}><code className={inlineCodeClass}>{`python3 -m venv .venv
.venv/bin/python -m pip install 'moto[server]==5.2.6'
terraform version
.venv/bin/python run_example.py`}</code></pre>
      <p>Terraform downloads the pinned AWS provider during setup. The script saves the plans and check results in <code>drift-results</code>. It refuses to overwrite that directory, so keep the results and use a new directory for another run. The simulator stops when the script finishes.</p>
      <p>These are the results from our run:</p>
      <pre className={codeClass} aria-label="Results of the Terraform drift checks" tabIndex={0}><code className={inlineCodeClass}>{testResult}</code></pre>
      <p>The local endpoint settings and disabled AWS identity checks belong only in this exercise. Keep your real environment’s authentication and account checks in place. The example demonstrates tag reconciliation; it does not test AWS permissions or how a live workload behaves after a change.</p>

      <h2 id="ignore-changes">When to use Terraform ignore_changes</h2>
      <p>Sometimes another system should own a particular setting. For example, an autoscaler may manage capacity while Terraform manages the surrounding infrastructure. In that arrangement, ignoring the specific attribute can be intentional.</p>
      <p>It is a different decision from keeping a manual fix in code. <code>ignore_changes</code> tells Terraform not to propose updates for the listed attributes; it does not copy their current values into your configuration. Avoid ignoring every attribute just to get a quiet plan. See <a href="https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle#ignore_changes">HashiCorp’s lifecycle reference</a> for the create and update behaviour.</p>

      <h2 id="before-next-release">Before the next release</h2>
      <ol>
        <li>Record what changed, why it changed and who owns the decision.</li>
        <li>Check the AWS account, region, Terraform workspace and variable files.</li>
        <li>Decide whether to keep the change, revert it or leave that setting under another system’s control.</li>
        <li>Review a fresh plan from the configuration you intend to deploy. Do not reuse a plan created before the manual change.</li>
        <li>After any approved resource change, check the application as well as Terraform’s result.</li>
      </ol>
      <p>For the surrounding release process, see our <TrackedLink to="/blog/cicd-best-practices#release-kit" eventName="Article Click" eventSource="terraform-drift-release-checklist">release checklist</TrackedLink>. If GitHub Actions cannot access AWS in the first place, follow the <TrackedLink to="/blog/github-actions-aws-oidc-trust-policy" eventName="Article Click" eventSource="terraform-drift-oidc">AWS role access checks</TrackedLink>.</p>
      <p>Need help reviewing an existing setup? <TrackedLink to="/contact?focus=devops" eventName="CTA Click" eventSource="terraform-drift-enquiry">Tell us what changed in AWS</TrackedLink>. For a new application environment, see our <TrackedLink to="/terraform-aws" eventName="Service Click" eventSource="terraform-drift-foundation">Terraform AWS setup service</TrackedLink>. Bringing existing infrastructure into Terraform is scoped separately.</p>
    </InsightArticle>
  </>;
}
