import { useState } from "react";
import { ArrowUpRightIcon, CheckIcon, ArrowCounterClockwiseIcon, GitBranchIcon } from "@phosphor-icons/react";
import TrackedLink from "./TrackedLink";

export default function CloudScene() {
  const [recovery, setRecovery] = useState(false);
  return (
    <section className="engineering-feature" aria-labelledby="engineering-title">
      <div className="site-container engineering-feature-grid">
        <div className="engineering-feature-copy" data-reveal>
          <p className="section-kicker">Inside our engineering</p>
          <h2 id="engineering-title">A release is only ready<br /><span>when recovery is, too.</span></h2>
          <p>Our Cloud Operations project connects Terraform, AWS Lambda and GitHub Actions. Each release checks the new version, switches traffic and checks the application again.</p>
          <p>If those checks fail, the release script requests a return to the previous compatible version.</p>
          <TrackedLink to="/portfolio/cloud-operations" eventName="Case Study Click" eventSource="homepage-engineering" className="underlined-link">Explore the project <ArrowUpRightIcon size={20} aria-hidden="true" /></TrackedLink>
        </div>
        <div className="release-window" data-recovery={recovery} data-reveal>
          <div className="release-window-head"><span><GitBranchIcon size={18} aria-hidden="true" /> The release path</span><span>AWS Lambda</span></div>
          <div className="release-choices" aria-label="Explore release outcomes">
            <button type="button" aria-pressed={!recovery} onClick={() => setRecovery(false)} aria-controls="release-explanation">When checks pass</button>
            <button type="button" aria-pressed={recovery} onClick={() => setRecovery(true)} aria-controls="release-explanation">When checks fail</button>
          </div>
          <div className="release-sequence" aria-hidden="true">
            <div className="release-step"><span className="release-symbol">01</span><div><strong>Check the candidate</strong><span>Before it receives traffic</span></div><CheckIcon size={18} /></div>
            <div className="release-step"><span className="release-symbol">02</span><div><strong>Move the live alias</strong><span>Promote the checked version</span></div><CheckIcon size={18} /></div>
            <div className="release-step release-outcome"><span className="release-symbol">03</span><div><strong>{recovery ? 'Restore the previous version' : 'Check the application'}</strong><span>{recovery ? 'Then verify the API again' : 'Confirm the release works through the API'}</span></div>{recovery ? <ArrowCounterClockwiseIcon size={20} /> : <CheckIcon size={18} />}</div>
          </div>
          <p id="release-explanation" className="release-explanation" aria-live="polite">{recovery ? 'If the new release fails its API checks, request a switch back to the previous compatible version. Check for concurrent changes before updating the alias.' : 'Build and check the candidate before promotion. After moving the live alias, check the application through API Gateway.'}</p>
          <TrackedLink to="/blog/aws-lambda-rollback-github-actions" eventName="Article Click" eventSource="homepage-release-guide" className="release-resource">See the code, walkthrough and tests <ArrowUpRightIcon size={18} aria-hidden="true" /></TrackedLink>
        </div>
      </div>
    </section>
  );
}
