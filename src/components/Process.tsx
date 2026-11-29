const steps = [
  { title: "Understand the problem", description: "We review your workload, constraints and the outcome your team needs." },
  { title: "Agree the work", description: "You get a defined scope, deliverables and a practical plan before implementation." },
  { title: "Build and hand over", description: "We deliver the changes with checks, documentation and a walkthrough for your engineers." },
];
export default function Process() {
  return <section className="process-section"><div className="site-container process-layout">
    <div data-reveal><p className="section-kicker">How we work</p><h2 className="heading-2">The people on the call<br />do the engineering.</h2><p className="body-3">Direct communication, visible progress and a handover that leaves your team in control.</p></div>
    <ol className="process-list">{steps.map((step,index)=><li key={step.title} data-reveal><span className="caption-4">0{index+1}</span><div><h3 className="heading-5">{step.title}</h3><p className="body-6">{step.description}</p></div></li>)}</ol>
  </div></section>;
}
