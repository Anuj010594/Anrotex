import { useState } from "react";
import { stoppedCosts, stoppedDefaults, stoppedFields, volumeRates, type StoppedField } from "@/lib/stopped-ec2-costs";
import TrackedLink from "./TrackedLink";
import "./cost-tools.css";
import { createCalculatorTracker } from "@/lib/calculator-analytics";

const money = (value: number) => "US$" + value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export default function StoppedEC2Calculator() {
  const [values, setValues] = useState(stoppedDefaults);
  const [type, setType] = useState<keyof typeof volumeRates>("gp3");
  const { costs, errors } = stoppedCosts(values);

  const [trackUse] = useState(() => createCalculatorTracker("stopped-ec2-calculator"));
  function update(next: typeof values, nextType = type) {
    setValues(next);
    setType(nextType);
    const changed = nextType !== type || (Object.keys(values) as StoppedField[]).some(k => Number(next[k]) !== Number(values[k]));
    trackUse(changed && !!stoppedCosts(next).costs);
  }

  function field(key: StoppedField) {
    const { label, whole, max } = stoppedFields[key];
    const id = "ec2-" + key;
    return <div className="min-w-0">
      <label htmlFor={id}>{label}</label>
      <input id={id} type="number" required inputMode={whole ? "numeric" : "decimal"} min={0} max={max}
        step={whole ? 1 : "any"} value={values[key]} aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? id + "-error" : undefined}
        onChange={event => update({ ...values, [key]: event.target.value })} />
      {errors[key] && <span className="block text-sm text-red-800" id={id + "-error"}>{errors[key]}</span>}
    </div>;
  }

  return <section className="cost-tool" aria-labelledby="ec2-calculator">
    <h2 id="ec2-calculator" className="!pt-0">Stopped EC2 cost calculator</h2>
    <p>Estimate what you’ll pay if you keep your disks, snapshots and public addresses. Use the total size of disks of the same type. For snapshots, enter the data AWS bills after incremental changes.</p>
    <div className="cost-fields">
      <div>
        <label htmlFor="ec2-type">EBS volume type</label>
        <select id="ec2-type" value={type} onChange={event => {
          const next = event.target.value as keyof typeof volumeRates;
          update({ ...values, volumeRate: volumeRates[next] }, next);
        }}>
          <option value="gp3">gp3 · General Purpose SSD</option>
          <option value="gp2">gp2 · General Purpose SSD</option>
          <option value="io2">io2 · Provisioned IOPS SSD</option>
        </select>
      </div>
      {field("volumeGb")}{field("snapshots")}{field("addresses")}{field("days")}
      <div className="self-end pb-2"><button type="button" onClick={() => { setValues(stoppedDefaults); setType("gp3"); }}>Reset example</button></div>
    </div>
    <details>
      <summary>Check or change the rates</summary>
      <p>Changing the disk type restores its example storage rate. Check <a href="https://aws.amazon.com/ebs/pricing/">EBS pricing</a> and <a href="https://aws.amazon.com/vpc/pricing/">public IPv4 pricing</a> for your region.</p>
      <div className="cost-fields">{field("volumeRate")}{field("snapshotRate")}{field("addressRate")}</div>
    </details>
    <div role="status" aria-live="polite" aria-atomic="true">
      {costs ? <>
        <div className="cost-totals">
          <div>Per 30 days<strong>{money(costs.monthly)}</strong></div>
          <div>For {Number(values.days)} {Number(values.days) === 1 ? "day" : "days"} stopped<strong>{money(costs.period)}</strong></div>
        </div>
        <dl className="cost-lines">
          <div><dt>EBS storage per month</dt><dd>{money(costs.storage)}</dd></div>
          <div><dt>Snapshots per month</dt><dd>{money(costs.snapshots)}</dd></div>
          <div><dt>Public IPv4 per month</dt><dd>{money(costs.addresses)}</dd></div>
        </dl>
      </> : <p>Check the fields and rates to see the estimate.</p>}
    </div>
    <p className="!text-sm">We use a 30-day month and assume you keep the same resources throughout. The estimate excludes provisioned IOPS, extra throughput, archive fees, commitments, discounts, taxes and other services.</p>
    <p><a href="#find-the-charge">Match the charges to your bill</a> or <TrackedLink to="/aws-cost-optimization#aws-review" eventName="Service Click" eventSource="ec2-calculator-review">see what an AWS review covers</TrackedLink>.</p>
  </section>;
}
