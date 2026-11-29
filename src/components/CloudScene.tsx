import { useState } from "react";
import { ArrowUpRightIcon, ArrowRightIcon, PlayIcon, CheckIcon, XIcon, ArrowCounterClockwiseIcon } from "@phosphor-icons/react";
import TrackedLink from "./TrackedLink";

const steps = [
  { label: "Check the new version", short: "Check", heading: "Check the code before sending users to it.", description: "The new version must save and read data correctly. The previous version keeps serving requests while these checks run.", status: "Checked separately" },
  { label: "Release the change", short: "Release", heading: "Send requests to the checked version.", description: "Once the first checks pass, the release code switches the application to version 8. Version 7 remains available in case it is needed again.", status: "Receiving requests" },
  { label: "Find a failed release", short: "Detect", heading: "A completed deployment can still fail its checks.", description: "The next check uses the application's normal entry point. In this walkthrough, that check returns an error, so the release is treated as failed.", status: "Check failed" },
  { label: "Switch back safely", short: "Recover", heading: "Return to the previous version, then check recovery.", description: "The code checks that another release has not changed the destination before switching back to version 7. The test then checks the restored application separately.", status: "Release stopped" },
];

const previousRoute = "M100 150 H150 Q165 150 165 135 V75 Q165 60 180 60 H255 M345 60 H420 Q435 60 435 75 V135 Q435 150 450 150 H500";
const newRoute = "M100 150 H150 Q165 150 165 165 V225 Q165 240 180 240 H255 M345 240 H420 Q435 240 435 225 V165 Q435 150 450 150 H500";

export default function CloudScene() {
  const [step, setStep] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const current = steps[step];
  const usingPrevious = step === 0 || step === 3;

  return (
    <section id="release-story" className="release-story" aria-labelledby="release-story-heading">
      <div className="site-container">
        <div className="story-introduction">
          <div>
            <p className="section-kicker">Our work / AWS Lambda</p>
            <h2 id="release-story-heading">When a release fails,<br /><span>have a way back.</span></h2>
          </div>
          <div>
            <p>Our Cloud Operations project connects GitHub Actions, Terraform and AWS Lambda. Explore how its release code checks a change and switches back when the application fails.</p>
            <TrackedLink to="/portfolio/cloud-operations" eventName="Case Study Click" eventSource="homepage-engineering" className="underlined-link">Explore the project <ArrowUpRightIcon size={18} aria-hidden="true" /></TrackedLink>
          </div>
        </div>

        <div className="story-explorer" data-reveal>
          <div className="story-steps" role="group" aria-label="Follow a Lambda release">
            {steps.map((item, index) => <button key={item.short} type="button" aria-pressed={step === index} aria-controls="release-story-detail" onClick={() => setStep(index)}>
              <span className="story-step-number">0{index + 1}</span><span>{item.label}</span><ArrowRightIcon size={18} aria-hidden="true" />
            </button>)}
          </div>
          <div className="story-visual">
            <div className="story-visual-heading"><span>Follow the requests</span><span>Version 7 <ArrowRightIcon size={14} aria-hidden="true" /> Version 8</span></div>
            <div className="release-diagram" data-step={step} role="img" aria-label={`Requests pass through API Gateway to version ${usingPrevious ? '7' : '8'}, which uses DynamoDB. Version 8: ${current.status.toLowerCase()}.`}>
              <svg className="release-routes" viewBox="0 0 600 300" preserveAspectRatio="none" aria-hidden="true">
                <path className={`story-route ${usingPrevious ? 'route-active' : ''}`} d={previousRoute} />
                <path className={`story-route ${!usingPrevious ? 'route-active' : ''}`} d={newRoute} />
                <path key={step} className="story-pulse" d={usingPrevious ? previousRoute : newRoute} />
              </svg>
              <div className="story-node node-requests" aria-hidden="true"><span>Application</span><strong>Requests</strong><small>API Gateway</small></div>
              <div className="story-node node-previous" data-active={usingPrevious} aria-hidden="true"><span>Previous version</span><strong>7 {usingPrevious && (step === 3 ? <ArrowCounterClockwiseIcon size={18} /> : <CheckIcon size={18} />)}</strong><small>{usingPrevious ? 'Serving requests' : 'Ready for recovery'}</small></div>
              <div className="story-node node-new" data-active={!usingPrevious} aria-hidden="true"><span>New version</span><strong>8 {step === 2 ? <XIcon size={18} /> : step === 0 ? <CheckIcon size={18} /> : null}</strong><small>{current.status}</small></div>
              <div className="story-node node-data" aria-hidden="true"><span>Shared data</span><strong>Database</strong><small>DynamoDB</small></div>
            </div>
            <div id="release-story-detail" className="story-detail" aria-live="polite" aria-atomic="true">
              <p className="story-detail-count">0{step + 1} / 04 — {current.short}</p>
              <h3>{current.heading}</h3>
              <p>{current.description}</p>
            </div>
            <div className="story-controls"><span>Choose a step to see what changes.</span><button type="button" onClick={() => setStep((step + 1) % steps.length)}>{step === 3 ? 'Start again' : 'Next step'} <ArrowRightIcon size={16} aria-hidden="true" /></button></div>
          </div>
        </div>

        <div className="story-evidence">
          <div><h3>See the code behind the story.</h3><p>Watch the 72-second walkthrough or follow the code and tests yourself. Switching code versions does not undo database changes; the previous version must still work with the current data.</p></div>
          <div className="story-evidence-actions">
            <button type="button" aria-expanded={showVideo} aria-controls="homepage-rollback-video" onClick={() => setShowVideo(!showVideo)} className="underlined-link"><PlayIcon size={18} aria-hidden="true" />{showVideo ? 'Close the walkthrough' : 'Watch the walkthrough'}<span>1:12</span></button>
            <TrackedLink to="/blog/aws-lambda-rollback-github-actions" eventName="Article Click" eventSource="homepage-release-guide" className="underlined-link">Read the code and tests <ArrowUpRightIcon size={18} aria-hidden="true" /></TrackedLink>
          </div>
        </div>
        <div id="homepage-rollback-video" hidden={!showVideo} className="story-video">
          {showVideo && <>
            <video controls playsInline preload="none" width={1080} height={1350} poster="/media/lambda-rollback/rollback-poster.jpg" aria-label="Lambda rollback walkthrough" aria-describedby="homepage-video-caption">
              <source src="/media/lambda-rollback/rollback-walkthrough.mp4" type="video/mp4" />
              <a href="/media/lambda-rollback/rollback-walkthrough.mp4">Download the Lambda rollback video</a>
            </video>
            <div><p className="section-kicker">From the Cloud Operations project</p><h3>A failed release.<br />A checked path back.</h3><p id="homepage-video-caption">This walkthrough runs the release code with simulated AWS responses. It shows the switch back to the previous version and the separate checks for recovery. No sound needed.</p><TrackedLink to="/blog/aws-lambda-rollback-github-actions#watch-rollback" eventName="Article Click" eventSource="homepage-video-transcript" className="underlined-link">Read the full walkthrough <ArrowUpRightIcon size={18} aria-hidden="true" /></TrackedLink></div>
          </>}
        </div>
      </div>
    </section>
  );
}
