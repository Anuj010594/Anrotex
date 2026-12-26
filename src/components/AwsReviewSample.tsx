import { useState } from "react";
import { STARTING_PROJECTS } from "@/lib/starting-projects";
import TrackedLink from "./TrackedLink";
import "./cost-tools.css";

const [review] = STARTING_PROJECTS;

export function SampleDownload({ source }: { source: string }) {
  return <div className="not-prose mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
    <a href="/downloads/aws-review-sample.pdf" download="Anrotex-AWS-review.pdf" data-contact-source={source}
      className="inline-flex items-center rounded-md bg-brand-navy px-4 py-3 text-sm font-semibold text-brand-off-white">
      Download the sample AWS review (PDF)
    </a>
    <a className="text-sm font-medium underline underline-offset-4" href="/downloads-policy">Download terms</a>
  </div>;
}

const questions = [
  ["workload", "Is the review for one existing workload?", "Yes", "No, it covers more"],
  ["location", "Does it use one account and one primary region?", "Yes", "No, it spans more"],
  ["resources", "How many resources should we check?", "Up to 20", "More than 20"],
];

export function ReviewScopeCheck() {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const wide = Object.values(answers).includes("wide");
  const unsure = Object.values(answers).includes("unsure");
  const complete = questions.every(([key]) => answers[key]);
  return <section className="cost-tool" aria-labelledby="review-fit">
    <h2 id="review-fit" className="!pt-0">Does the {review.price} review fit your workload?</h2>
    <p>The fixed fee covers one workload. For a bill that spans accounts or teams, we scope the audit and agree on a price with you first.</p>
    {questions.map(([key, label, single, multiple]) => <div key={key} className="my-5">
      <label htmlFor={"scope-" + key}>{label}</label>
      {key === "resources" && <small className="block mt-1">Count each EC2 instance, database and load balancer separately.</small>}
      <select id={"scope-" + key} value={answers[key] ?? ""} onChange={e => setAnswers({ ...answers, [key]: e.target.value })}>
        <option value="">Choose an answer</option>
        <option value="single">{single}</option>
        <option value="wide">{multiple}</option>
        <option value="unsure">I’m not sure yet</option>
      </select>
    </div>)}
    <div role="status" aria-atomic="true">
      {complete && <div className="mt-6 border-t border-brand-navy/25 pt-4">
        <strong>{wide ? "A wider AWS audit is a better fit." : unsure ? "Let’s check the scope together." : "Your workload fits the US$500 review."}</strong>
        <p>{wide ? "We’ll agree on coverage and quote separately. You can also start with one workload and up to 20 resources." : unsure ? "Tell us which part of the bill concerns you. We’ll help identify the resources and confirm the fee before you decide." : "We’ll confirm the scope in writing. You receive the findings within five business days after we have the agreed access and information. Implementation is priced separately."}</p>
        <TrackedLink to={wide ? "/contact?focus=aws-audit" : "/contact?focus=aws-review"} eventName="Service Click" eventSource={wide ? "scope-wide" : unsure ? "scope-question" : "scope-review"}>
          {wide ? "Ask for an AWS audit quote" : unsure ? "Ask about the scope" : "Discuss the US$500 review"}
        </TrackedLink>
      </div>}
    </div>
    <button className="mt-4" type="button" onClick={() => setAnswers({})}>Start over</button>
  </section>;
}
