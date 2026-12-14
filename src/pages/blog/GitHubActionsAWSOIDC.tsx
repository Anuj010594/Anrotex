import { ArrowRightIcon as ArrowRight } from "@phosphor-icons/react";
import "./troubleshooting.css";
import InsightArticle from "@/components/InsightArticle";
import SEO from "@/components/SEO";
import TrackedLink from "@/components/TrackedLink";
import { articleSchema, breadcrumbSchema } from "@/lib/seo";
import trustPolicy from "@/content/examples/aws-oidc/trust-policy.json?raw";
import identityWorkflow from "@/content/examples/aws-oidc/check-identity.yml?raw";

const path = "/blog/github-actions-aws-oidc-trust-policy";
const title = "GitHub Actions AWS OIDC: why role access fails";
const description = "Fix GitHub Actions AWS OIDC errors. Check IAM role trust policies, id-token permissions and environment claims, then verify access without deploying.";
const toc = [
  { id: "find-failed-step", label: "Find your AWS OIDC error" },
  { id: "environment-change", label: "Check the environment change" },
  { id: "subject-format", label: "Check the repository identity" },
  { id: "trust-policy", label: "Match the AWS trust policy" },
  { id: "check-identity", label: "Check access without deploying" },
  { id: "before-deploying", label: "Check what must stay blocked" },
];
const codeClass = "mt-6 overflow-x-auto rounded-2xl bg-brand-navy p-5 text-sm leading-6 text-brand-off-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-brand-teal";
const inlineCodeClass = "!bg-transparent !p-0 !text-inherit";

export default function GitHubActionsAWSOIDC() {
  return <>
    <SEO title="GitHub Actions AWS OIDC: Fix Trust Policy Errors | Anrotex" description={description} path={path} type="article" structuredData={[
      articleSchema({ headline: title, description, path, datePublished: "2026-12-01", dateModified: "2026-12-14", reviewed: false }),
      breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Insights", path: "/blog" }, { name: "GitHub Actions AWS access", path }]),
    ]} />
    <InsightArticle eyebrow="GitHub Actions and AWS" title={title}
      description="Your build passes, but AWS refuses the deployment. Before adding more permissions, check which identity your workflow is sending."
      introActions={<nav aria-label="Find the error in your GitHub Actions log" className="error-links">
        <a href="#credentials-not-loaded">Credentials could not be loaded</a>
        <a href="#role-denied">Could not assume role with OIDC</a>
        <a href="#service-denied">Access denied after sign-in</a>
        <a href="#environment-change">Failure after adding an environment</a>
      </nav>}
      published="1 December 2026" updated="14 December 2026" readTime="8 minute read" reviewed={false} toc={toc}
      ctaTitle="Get your release pipeline working." ctaDescription="We help small teams set up AWS access, deployment checks and recovery steps. See what our CI/CD pipeline setup includes."
      ctaHref="/ci-cd-automation#cicd-setup" ctaLabel="See the pipeline setup">

      <p>You add a production environment to a GitHub Actions job. The application code has not changed. The build still passes. Then the AWS credentials step fails with <code className="[overflow-wrap:anywhere]">Not authorized to perform sts:AssumeRoleWithWebIdentity</code>.</p>
      <p>One thing did change: the identity GitHub sends to AWS. A policy that allowed your <code>main</code> branch may no longer match a job that names an environment.</p>
      <p>There is another easy-to-miss cause: newer repositories can use an identity containing permanent owner and repository IDs. A policy copied from an older tutorial may have the right names but the wrong format.</p>

      <h2 id="find-failed-step">First, find which request AWS refused</h2>
      <p><strong>OpenID Connect, or OIDC, lets GitHub request temporary AWS credentials without storing a long-lived AWS access key.</strong> Two separate checks matter: whether the job can assume the role, and what that role can do afterwards.</p>
      <figure className="my-8 border-y border-brand-navy/20 py-6">
        <figcaption className="font-bold text-brand-navy">Where the failure happens matters</figcaption>
        <ol className="!mt-5 !list-none !space-y-0 !pl-0 grid gap-5 md:grid-cols-3">
          <li className="border-l-2 border-brand-navy/30 pl-4"><strong>1. GitHub identifies the job</strong><p className="!mt-2 !text-base !leading-6">The job requests a signed identity token.</p></li>
          <li className="border-l-2 border-brand-navy/30 pl-4"><strong>2. AWS checks the trust policy</strong><p className="!mt-2 !text-base !leading-6">If the identity is allowed, AWS issues temporary credentials.</p></li>
          <li className="border-l-2 border-brand-navy/30 pl-4"><strong>3. The job calls an AWS service</strong><p className="!mt-2 !text-base !leading-6">AWS checks the action and resource permissions for that request.</p></li>
        </ol>
      </figure>
      <div role="region" aria-label="AWS authentication and permission failures" tabIndex={0} className="overflow-x-auto">
        <table><thead><tr><th scope="col">Where it stops</th><th scope="col">Check first</th><th scope="col">What will not fix it</th></tr></thead><tbody>
          <tr><td><a href="#credentials-not-loaded">The job cannot request an OIDC token</a></td><td>The job’s <code>id-token: write</code> permission and workflow restrictions</td><td>Adding an AWS service permission</td></tr>
          <tr><td><a href="#role-denied">AssumeRoleWithWebIdentity is denied</a></td><td>Role ARN, identity provider, audience and subject in the trust policy</td><td>Giving the role administrator access</td></tr>
          <tr><td><a href="#service-denied">Credentials work, but a later AWS command is denied</a></td><td>The exact action, resource and all applicable permission policies</td><td>Allowing more repositories to assume the role</td></tr>
        </tbody></table>
      </div>
      <p>AWS explains the distinction between a role’s <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/id_roles_create_for-idp_oidc.html">trust policy and permissions policy</a>. For an error after authentication, follow its <a href="https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot_access-denied.html">access-denied troubleshooting guide</a>; resource policies, permissions boundaries and organization rules can also affect the result.</p>

      <h3 id="role-denied">“Could not assume role with OIDC”</h3>
      <p>Read the rest of the error. If it says <code className="[overflow-wrap:anywhere]">Not authorized to perform sts:AssumeRoleWithWebIdentity</code>, compare the role ARN and <a href="#trust-policy">trust policy</a> with the identity sent by this job. Check the account, provider, audience and subject. Two common causes are a <a href="#environment-change">new environment</a> and a <a href="#subject-format">different repository identity format</a>.</p>
      <p>A timeout or expired-token message needs a different check. Start with connectivity or token timing; loosening the trust policy will not fix either.</p>

      <h3 id="credentials-not-loaded">“Credentials could not be loaded”</h3>
      <p>This message alone does not prove the AWS trust policy is wrong. If you intend to use OIDC, check that <code>role-to-assume</code> contains the intended role ARN, the job has <code>id-token: write</code>, and <code>force-skip-oidc</code> is not enabled. A job-level permissions block can override the workflow-level setting.</p>
      <p><code>id-token: write</code> lets the job request an identity token; it does not grant permission to change AWS resources. Check the <a href="https://github.com/aws-actions/configure-aws-credentials#oidc-configuration-details">credentials action’s OIDC settings</a> before replacing temporary access with stored AWS keys.</p>

      <h3 id="service-denied">Access denied after AWS issues credentials</h3>
      <p>Which command failed first? If the job assumed the intended role but an upload failed, check the denied action and the destination named in the error. Compare both with the permissions for that role and resource. A working login can still leave the job without permission to upload.</p>
      <p>If you are unsure which account or role the job used, <a href="#check-identity">check its identity without deploying</a>. Keep tokens and temporary credentials out of the logs.</p>

      <h2 id="environment-change">Why OIDC can fail after adding a GitHub environment</h2>
      <p>The token’s <code>sub</code>, or subject, identifies the job’s repository and context. With GitHub’s standard subject layout, a job naming an environment uses that environment in place of the branch context.</p>
      <figure className="my-8 rounded-2xl border border-brand-navy/20 bg-brand-stone/30 p-5 md:p-7">
        <figcaption className="font-bold text-brand-navy">Same repository. Same branch. Different subject.</figcaption>
        <div className="mt-5 grid gap-5 sm:grid-cols-[1fr_auto_1fr] sm:items-center">
          <div><p className="!mt-0 !text-sm font-semibold">Before: no environment on the job</p><p className="!mt-2"><code>ref:refs/heads/main</code></p></div>
          <ArrowRight className="h-5 w-5 rotate-90 sm:rotate-0" aria-hidden="true" />
          <div><p className="!mt-0 !text-sm font-semibold">After: environment: production</p><p className="!mt-2"><code>environment:production</code></p></div>
        </div>
        <p className="!mt-5 !text-base">An exact match for the first value rejects the second.</p>
      </figure>
      <p><strong>The environment subject alone does not restrict access to main.</strong> In GitHub, configure that environment’s deployment rules to allow only the intended branch. Add required reviewers where your plan supports them. Simply writing <code>environment: production</code> in YAML does not add either protection.</p>
      <p>Check the settings under your repository’s <strong>Settings → Environments</strong>. Protect changes to the workflow itself too. GitHub documents <a href="https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments">environment rules and plan availability</a>.</p>

      <h2 id="subject-format">Check the repository identity before copying a policy</h2>
      <p>GitHub documents an ID-based default for repositories created after 15 July 2026, and for later renames or transfers. Older repositories can keep the previous format or opt in. Custom subject templates can change it again. Check your repository’s OIDC configuration; do not guess from its name.</p>
      <div role="region" aria-label="GitHub OIDC subject formats" tabIndex={0} className="overflow-x-auto">
        <table><thead><tr><th scope="col">Format</th><th scope="col">Example with a production environment</th></tr></thead><tbody>
          <tr><td>Name-based</td><td><code>repo:example-team/payments-api:environment:production</code></td></tr>
          <tr><td>With permanent IDs</td><td><code>repo:example-team@123456/payments-api@654321:environment:production</code></td></tr>
        </tbody></table>
      </div>
      <p>Use the exact names, IDs and case. A colon inside an environment name becomes <code>%3A</code>. The ID-based rollout does not apply to GitHub Enterprise Server. See <a href="https://docs.github.com/en/actions/reference/security/oidc">GitHub’s subject-format reference</a> for your setup.</p>
      <p>If you use GitHub CLI, this read-only command returns the owner and repository IDs. Replace the example path. It does not tell you whether a custom subject template is active.</p>
      <pre className={codeClass} aria-label="Look up GitHub owner and repository IDs" tabIndex={0}><code className={inlineCodeClass}>{`gh api repos/example-team/payments-api --jq '{owner_id: .owner.id, repository_id: .id}'`}</code></pre>

      <h2 id="trust-policy">AWS OIDC trust policy example for GitHub Actions</h2>
      <p>Here is a complete trust policy for the ID-based example. Replace the AWS account number, repository identity and environment before use. The GitHub OIDC provider must already exist in that AWS account. This example uses the standard AWS partition and <code>sts.amazonaws.com</code> audience.</p>
      <pre className={codeClass} aria-label="AWS role trust policy for one GitHub environment" tabIndex={0}><code className={inlineCodeClass}>{trustPolicy}</code></pre>
      <p><code>aud</code> identifies the intended recipient of the token. <code>sub</code> identifies the intended job context. Both must match here. For a job without an environment, use the appropriate branch subject instead. Do not add both identities unless both are deliberately allowed.</p>
      <p>Changing the subject to a repository-wide wildcard may make the error disappear while admitting other branches or environments. Fix the mismatch instead. <a href="https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-aws">GitHub’s AWS OIDC setup guide</a> explains the provider, audience and token permission.</p>

      <h2 id="check-identity">Check the connection without deploying the application</h2>
      <p>Try this in a separate test repository and AWS test account. Create a dedicated <code>github-oidc-check</code> role with the matching trust policy and no attached AWS permissions policies. Read the <a href="/downloads-policy">sample-code usage terms</a> before using the examples.</p>
      <p>Create the GitHub environment named <code>production</code> in that test repository and restrict it to <code>main</code>. Here the name matches the example; it does not mean using your real production account. Replace both account numbers in the workflow and all sample values in the policy.</p>
      <p>Save this as <code>.github/workflows/check-aws-identity.yml</code> on the test repository’s default branch. From the Actions tab, select <strong>Check AWS identity → Run workflow → main</strong>. The job requests credentials and prints the account and assumed-role ARN. It does not build or deploy your application.</p>
      <pre className={codeClass} aria-label="GitHub Actions workflow to check AWS identity without deploying" tabIndex={0}><code className={inlineCodeClass}>{identityWorkflow}</code></pre>
      <p><code>allowed-account-ids</code> makes the credentials action fail if the returned account is unexpected. The action is pinned to the full commit for <a href="https://github.com/aws-actions/configure-aws-credentials/releases/tag/v6.3.2">version 6.3.2</a>. Review future updates before changing that pin. This workflow uses a fresh GitHub-hosted runner and does not check out application code.</p>
      <p>Check that the output names your test account and <code>assumed-role/github-oidc-check/</code>. AWS’s <a href="https://docs.aws.amazon.com/STS/latest/APIReference/API_GetCallerIdentity.html">GetCallerIdentity operation</a> does not require an attached permission to return this information. A successful result proves this job obtained the role; it does not prove it can deploy or that other jobs are blocked.</p>
      <p>Keep raw identity tokens and temporary credentials out of logs. The account and role details can identify your infrastructure too, so review logs before sharing them. Follow <a href="https://docs.github.com/en/actions/reference/security/secure-use">GitHub’s workflow security guidance</a> when adding further steps.</p>

      <h2 id="before-deploying">Check what must stay blocked</h2>
      <p>Use the test account to check both the intended path and the paths you want to reject. Never widen the real production role to make these checks pass.</p>
      <ul>
        <li><strong>Intended repository, main branch, correct environment:</strong> the identity check succeeds with the expected account and role.</li>
        <li><strong>Another branch:</strong> the example job is skipped by its branch condition. To check the environment rule separately, use a temporary identity-only test job without that condition; GitHub should block it before the job runs.</li>
        <li><strong>No environment, or a different environment:</strong> a test job that reaches AWS should fail the exact subject match.</li>
        <li><strong>A different repository:</strong> its identity should not match this role’s trust policy.</li>
      </ul>
      <p>Keep pull-request checks separate from jobs with AWS access, especially when outside contributors can submit code. An environment name is not a substitute for those boundaries.</p>
      <p>Once authentication is correct, scope the deployment role to the actions and resources your application needs. Re-run the application’s deployment and recovery checks in staging before changing production. Our <TrackedLink to="/blog/aws-lambda-rollback-github-actions" eventName="Article Click" eventSource="oidc-guide-rollback">Lambda rollback walkthrough</TrackedLink> shows the next part: checking a new version and switching back when it fails.</p>

      <div className="mt-10 border-t border-brand-navy/20 pt-7">
        <h2>Need help with the whole release path?</h2>
        <p>Our <TrackedLink to="/ci-cd-automation#cicd-setup" eventName="Service Click" eventSource="oidc-guide-pipeline">US$1,500 CI/CD pipeline setup</TrackedLink> covers one application, one repository and one CI platform deploying to an existing AWS staging environment. It includes deployment checks, a recovery test and handover. See the full scope and pricing terms before booking.</p>
        <p>For an existing pipeline, start with the <TrackedLink to="/blog/cicd-best-practices#release-kit" eventName="Article Click" eventSource="oidc-guide-checklist">release checklist</TrackedLink>, or <TrackedLink to="/contact?focus=cicd-setup" eventName="CTA Click" eventSource="oidc-guide-enquiry">tell us where your releases get stuck</TrackedLink>.</p>
      </div>
    </InsightArticle>
  </>;
}
