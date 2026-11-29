import { useState } from "react";
import { ArrowUpRightIcon } from "@phosphor-icons/react";
import TrackedLink from "./TrackedLink";

const stages = [
  { name: "Review", title: "Check the change.", description: "Build and check the candidate before it reaches the live Lambda alias." },
  { name: "Release", title: "Move forward with a way back.", description: "Promote the checked version, then verify the API responds as expected." },
  { name: "Recover", title: "Make recovery part of the release.", description: "If the new release fails its checks, restore the previous compatible version and check the API again." },
];

export default function CloudScene() {
  const [stage, setStage] = useState(1);
  return <div className="cloud-scene" data-stage={stage}>
    <div className="scene-story">
      <p className="caption-2">Inside a release / Cloud Operations</p>
      <div id="cloud-stage-description" className="scene-description" aria-live="polite">
        <h2 className="heading-3">{stages[stage].title}</h2>
        <p className="body-6">{stages[stage].description}</p>
      </div>
      <TrackedLink to="/portfolio/cloud-operations" eventName="Case Study Click" eventSource="homepage-engineering" className="scene-project-link button-sm">Explore the engineering <ArrowUpRightIcon size={20} aria-hidden="true" /></TrackedLink>
    </div>
    <div className="scene-visual">
      <div className="scene-visual-top caption-2"><span>GitHub Actions → AWS Lambda</span><span>Release &amp; recovery</span></div>
      <svg viewBox="0 0 720 330" className="infrastructure-art" role="img" aria-labelledby="release-art-title release-art-description">
        <title id="release-art-title">Lambda release and recovery path</title>
        <desc id="release-art-description">A candidate is checked before promotion to the live alias. API checks can trigger a return to the previous compatible version.</desc>
        <g fill="none" stroke="currentColor" className="diagram-paths"><path d="M136 148H290 M430 148H584" /><path d="M620 194V268H360V220" strokeDasharray="4 7" /><path d="m353 229 7 -9 7 9" /><circle cx="360" cy="148" r="116" className="diagram-orbit" /><circle cx="360" cy="148" r="96" /></g>
        <g className={`diagram-node ${stage === 0 ? 'is-selected' : ''}`}><rect x="64" y="112" width="72" height="72" rx="16" /><path d="M87 131v34m26-28v10c0 10-26 5-26 18" fill="none" /><circle cx="87" cy="131" r="4" /><circle cx="113" cy="137" r="4" /><circle cx="87" cy="165" r="4" /></g>
        <g className={`diagram-core ${stage === 1 ? 'is-selected' : ''}`}><circle cx="360" cy="148" r="68" /><text x="360" y="171" textAnchor="middle">λ</text></g>
        <g className={`diagram-node ${stage === 2 ? 'is-selected' : ''}`}><rect x="584" y="112" width="72" height="72" rx="16" /><path d="m600 148 10 10 24-24" fill="none" /></g>
        <g className="diagram-labels" textAnchor="middle"><text x="100" y="216">Candidate</text><text x="360" y="54">Live alias</text><text x="620" y="216">API checks</text><text x="493" y="298">Restore previous version</text></g>
        <g className="diagram-packet diagram-packet-one"><circle cx="151" cy="148" r="4" /></g><g className="diagram-packet diagram-packet-two"><circle cx="446" cy="148" r="4" /></g>
      </svg>
      <div className="scene-controls" aria-label="Explore the release process">
        {stages.map((item, index) => <button type="button" key={item.name} aria-pressed={stage === index} aria-controls="cloud-stage-description" onClick={()=>setStage(index)} className="button-sm"><span className="caption-4">0{index+1}</span>{item.name}<span className="control-mark" aria-hidden="true" /></button>)}
      </div>
    </div>
  </div>;
}
