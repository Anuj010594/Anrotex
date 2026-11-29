import { ArrowUpRightIcon as ArrowUpRight, GitBranchIcon as GitBranch, DatabaseIcon as Database, BracketsCurlyIcon as Braces, CheckIcon as Check } from "@phosphor-icons/react";
import TrackedLink from "./TrackedLink";

export default function CloudOperationsCard({ source }: { source: string }) {
  return <section aria-label="Cloud Operations engineering project" className="project-showcase">
    <div className="site-container project-showcase-grid">
      <div>
        <p className="engineering-label">Inside the engineering / Cloud Operations</p>
        <h2>A release is only as good<br />as its <em>recovery.</em></h2>
        <p>An AWS operations API built with Terraform, candidate checks and a rollback path when the deployed API fails its checks.</p>
        <TrackedLink to="/portfolio/cloud-operations" eventName="Case Study Click" eventSource={`${source}-cloud-operations`} className="text-link">Explore the architecture and tests <ArrowUpRight size={18} aria-hidden="true" /></TrackedLink>
      </div>
      <div className="release-map" aria-label="Cloud Operations release and recovery path">
        <div className="release-map-top"><span className="mono-label">Release path</span><span>GitHub Actions + AWS</span></div>
        <div className="release-map-flow"><div><GitBranch /><strong>Check</strong><span>Candidate version</span></div><span className="flow-connector" aria-hidden="true" /><div><Braces /><strong>Promote</strong><span>Lambda live alias</span></div><span className="flow-connector" aria-hidden="true" /><div><Database /><strong>Serve</strong><span>Requests API</span></div></div>
        <div className="recovery-path"><span aria-hidden="true">↳</span><p>If the release fails its checks, restore the previous version.</p></div>
        <div className="release-map-bottom"><Check size={15} aria-hidden="true" /><span>Explore the local failure tests and recovery procedure.</span></div>
      </div>
    </div>
  </section>;
}
