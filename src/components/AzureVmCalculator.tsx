import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { createCalculatorTracker } from "@/lib/calculator-analytics";
import { readVmShare, vmAnchor, vmCsv, vmDefaults, vmEstimate, vmFields, vmKeys, vmShareHash, type VmInputs, type VmKey } from "@/lib/azure-vm-cost";
import TrackedLink from "./TrackedLink";
import "./cost-tools.css";

const money = (n: number) => "US$" + n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const schedules = [
  ["20 days at 8 hours", "20", "8"], ["All 720 hours", "30", "24"], ["Fully deallocated", "0", "0"],
];

export default function AzureVmCalculator() {
  const { hash } = useLocation();
  const [values, setValues] = useState(vmDefaults);
  const [trackUse] = useState(() => createCalculatorTracker("azure-vm-calculator"));
  const [notice, setNotice] = useState("");
  const [manual, setManual] = useState("");
  const { costs, errors } = vmEstimate(values);

  useEffect(() => {
    if (!hash.startsWith(vmAnchor + "=")) return;
    const shared = readVmShare(hash);
    setValues(shared ?? vmDefaults);
    setManual("");
    setNotice(shared ? "Shared estimate loaded." : "This link is incomplete. The example is shown instead.");
    document.getElementById("azure-calculator")?.scrollIntoView();
  }, [hash]);

  function edit(next: VmInputs) {
    setManual("");
    setNotice("");
    setValues(next);
    trackUse(!!vmEstimate(next).costs && vmKeys.some(k => Number(next[k]) !== Number(values[k])));
  }

  function field(key: VmKey) {
    const { label, min, max, whole } = vmFields[key];
    const id = "vm-" + key;
    return <div key={key}>
      <label htmlFor={id}>{label}</label>
      <input id={id} type="number" min={min} max={max} step={whole ? 1 : "any"} required
        inputMode={whole ? "numeric" : "decimal"} value={values[key]} aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? id + "-error" : undefined}
        onChange={e => edit({ ...values, [key]: e.target.value })} />
      {errors[key] && <span id={id + "-error"} className="text-sm text-red-800">{errors[key]}</span>}
    </div>;
  }

  async function share() {
    const link = window.location.origin + window.location.pathname + vmShareHash(values);
    try {
      await navigator.clipboard.writeText(link);
      setNotice("Estimate link copied.");
      setManual("");
    } catch {
      setManual(link);
      setNotice("Select and copy the link below.");
    }
  }

  return <section className="cost-tool" aria-labelledby="azure-calculator">
    <h2 id="azure-calculator" className="!pt-0">Azure VM cost calculator</h2>
    <p>Compare keeping your VMs allocated all month with deallocating them after work. Enter the same rates for each VM. Use zero for any charge that doesn’t apply.</p>
    <div className="cost-fields">{vmKeys.slice(0, 4).map(field)}</div>
    <h3>When do you need the VMs?</h3>
    <div className="mt-3 flex gap-2 flex-wrap">{schedules.map(([name, days, hours]) =>
      <button key={name} type="button" aria-pressed={values.days === days && values.hours === hours}
        onClick={() => edit({ ...values, days, hours })}>{name}</button>)}</div>
    <div className="cost-fields">{field("days")}{field("hours")}</div>
    <div role="status" aria-atomic="true">
      {costs ? <>
        <div className="cost-totals">
          <div>Always allocated<strong>{money(costs.full)}</strong></div>
          <div>With your schedule<strong>{money(costs.scheduled)}</strong></div>
        </div>
        <p>Each VM stays allocated for {Number(costs.allocated.toFixed(8))} of 720 hours. Disks and public IPs stay in place for all 30 days.</p>
        <dl className="cost-lines">
          <div><dt>Compute</dt><dd>{money(costs.compute)}</dd></div>
          <div><dt>Managed disks</dt><dd>{money(costs.disks)}</dd></div>
          <div><dt>Public IPs</dt><dd>{money(costs.ips)}</dd></div>
          <div><dt>Potential savings in 30 days</dt><dd>{money(costs.saving)}</dd></div>
          <div><dt>Projected savings in 365 days</dt><dd>{money(costs.annual)}</dd></div>
        </dl>
      </> : <p>Check the highlighted fields to see your costs.</p>}
    </div>
    <p className="!text-sm">The annual estimate uses the same daily average all year. These example rates assume pay-as-you-go billing. Reservations and savings plans may reduce what you save. Backups, software, data transfer and taxes are excluded.</p>
    <div className="flex gap-2 flex-wrap items-center">
      {costs && <>
        <a className="cost-export" href={"data:text/csv;charset=utf-8," + encodeURIComponent(vmCsv(values))} download="azure-vm-costs.csv">Download CSV</a>
        <button type="button" onClick={share}>Copy estimate link</button>
      </>}
      <button type="button" onClick={() => { setValues(vmDefaults); setManual(""); setNotice("Example restored."); }}>Reset example</button>
    </div>
    <p className="!text-sm">Anyone with the link can see the rates and schedule you entered.</p>
    <div role="status">{notice}</div>
    {manual && <label>Estimate link<input readOnly value={manual} onFocus={e => e.target.select()} /></label>}
    <p>Need help matching this estimate to your bill? <TrackedLink to="/contact?cloud=azure&focus=cost-review" eventName="Service Click" eventSource="azure-vm-calculator-review">Discuss an Azure cost review</TrackedLink>.</p>
  </section>;
}
