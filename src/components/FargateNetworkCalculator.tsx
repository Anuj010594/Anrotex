import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import "./cost-tools.css";
import TrackedLink from "@/components/TrackedLink";
import { createFargateCalculatorTracker } from "@/lib/fargate-calculator-analytics";
import {
  calculateNetworkCosts, defaultNetworkCostValues, networkCostFields, networkCsv, networkLink, networkPresets, readNetworkLink, type NetworkCostField,
} from "@/lib/fargate-network-costs";

const money = (value: number) => `US$${value.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const workloadFields: NetworkCostField[] = ["zones", "services", "hours", "awsGb"];
const rateFields: NetworkCostField[] = ["natHourly", "ipv4Hourly", "natPerGb", "endpointHourly", "endpointPerGb"];

export default function FargateNetworkCalculator() {
  const [values, setValues] = useState(defaultNetworkCostValues);
  const [needsPublicIpv4, setNeedsPublicIpv4] = useState(false);
  const { search } = useLocation();
  const encoded = new URLSearchParams(search).get("network");
  const [message, setMessage] = useState("");
  const [invalidLink, setInvalidLink] = useState(false);
  useEffect(() => {
    const shared = encoded === null ? null : readNetworkLink(encoded);
    setValues(shared?.values ?? defaultNetworkCostValues);
    setNeedsPublicIpv4(shared?.needsPublicIpv4 ?? false);
    setInvalidLink(encoded !== null && !shared);
    setMessage("");
  }, [encoded]);
  const [trackUse] = useState(createFargateCalculatorTracker);
  const { costs, errors } = calculateNetworkCosts(values, needsPublicIpv4);

  function update(next: typeof values, external: boolean, track = true) {
    setInvalidLink(false);
    setMessage("");
    setNeedsPublicIpv4(external);
    setValues(next);
    if (track) trackUse(next, external);
  }

  const field = (key: NetworkCostField) => {
    const definition = networkCostFields[key];
    return <div key={key} className="min-w-0">
      <label htmlFor={`network-${key}`} className="block text-sm font-semibold leading-6 text-brand-navy">{definition.label}</label>
      <input id={`network-${key}`} type="number" inputMode={definition.whole ? "numeric" : "decimal"}
        min={definition.min} max={definition.max} step={definition.whole ? 1 : "any"} required
        value={values[key]} onChange={event => {
          const next = { ...values, [key]: event.target.value };
          update(next, needsPublicIpv4);
        }}
        aria-invalid={Boolean(errors[key])} aria-describedby={errors[key] ? `network-${key}-error` : undefined}
        className="mt-2 min-h-12 w-full rounded border border-brand-navy/40 bg-brand-off-white px-3 py-2 text-base text-brand-navy focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-navy" />
      {errors[key] && <span id={`network-${key}-error`} className="mt-2 block text-sm leading-5 text-red-800">{errors[key]}</span>}
    </div>;
  };

  const cards = costs ? [
    { label: "NAT gateways", value: costs.nat, note: "AWS service and public IPv4 traffic use NAT." },
    { label: "Interface endpoints", value: costs.endpoints, note: "Only if endpoints cover every required connection." },
    { label: "NAT + endpoints", value: costs.combined, note: "AWS service traffic uses endpoints. Public IPv4 traffic uses NAT." },
  ] : [];

  return <section aria-labelledby="cost-calculator" className="cost-tool">
    <h2 id="cost-calculator" className="!pt-0">NAT gateway vs VPC endpoints cost calculator</h2>
    <p>Choose an example or enter your Fargate traffic below. The starting rates are for Ohio.</p>
    {invalidLink && <p role="alert">This link is incomplete. The Ohio example is shown instead.</p>}
    <div role="group" aria-label="Traffic examples" className="mt-5 flex flex-wrap gap-2">
      {networkPresets.map(({ label, awsGb, internetGb }) => <button type="button" key={label}
        aria-pressed={values.awsGb === awsGb && values.internetGb === internetGb && needsPublicIpv4 === (internetGb !== "0")}
        onClick={() => {
          const next = { ...values, awsGb, internetGb };
          update(next, internetGb !== "0");
        }}>{label} · {Number(awsGb).toLocaleString("en-US")} GB</button>)}
    </div>
    <div className="cost-summary" role="status" aria-live="polite" aria-atomic="true">
      {costs ? cards.map(({ label, value }) =>
        <div key={label}>{label}<strong>{value ? money(value.total) : "Needs a public route"}</strong></div>
      ) : "Check the highlighted fields and rates to see an estimate."}
    </div>
    <p className="!text-sm">Monthly estimates include processing and hourly charges. The growing and high traffic examples include 20 GB of public API traffic.</p>
    <div className="cost-fields">{workloadFields.map(field)}</div>
    <p className="!text-sm !leading-6">Count AWS service traffic once across all AZs and endpoint services, including requests and responses. Leave out image layers and other S3 traffic that use the free S3 gateway endpoint.</p>
    <label className="mt-6 !flex cursor-pointer items-start gap-3 text-base leading-6 text-brand-navy">
      <input type="checkbox" checked={needsPublicIpv4} onChange={event => {
        const checked = event.target.checked;
        const next = checked ? values : { ...values, internetGb: "0" };
        update(next, checked);
      }} className="mt-1 h-5 w-5 shrink-0 accent-brand-navy" />
      <span>The app needs external APIs or other public IPv4 connections</span>
    </label>
    {needsPublicIpv4 && <div className="mt-5">{field("internetGb")}</div>}
    <details className="mt-6 border-y border-brand-navy/20 py-5">
      <summary className="cursor-pointer font-semibold text-brand-navy">Check or change the rates</summary>
      <p className="!text-sm !leading-6">Defaults use US East (Ohio) rates checked on 8 December 2026. Prices are in US dollars. Check <a href="https://aws.amazon.com/vpc/pricing/">NAT and public IPv4 prices</a> and <a href="https://aws.amazon.com/privatelink/pricing/">PrivateLink prices</a> for your region.</p>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">{rateFields.map(field)}</div>
    </details>
    <button type="button" onClick={() => update(defaultNetworkCostValues, false, false)}
      className="mb-1">Reset to the Ohio example</button>

    {costs && <>
      <div className="mt-5 grid gap-4 lg:grid-cols-3">
        {cards.map(card => <div key={card.label} className="min-w-0 rounded border border-brand-navy/20 bg-[#fffaf3] p-4">
          <h3 className="!pt-0 !text-lg !font-semibold !leading-6">{card.label}</h3>
          {card.value ? <>
            <p className="!mt-3 break-words !text-2xl !font-semibold !leading-8 text-brand-navy">{money(card.value.total)}</p>
            <dl className="mt-4 space-y-2 text-sm leading-6">
              <div><dt>Hours and addresses</dt><dd className="font-semibold text-brand-navy">{money(card.value.fixed)}</dd></div>
              <div><dt>Data processing</dt><dd className="font-semibold text-brand-navy">{money(card.value.processing)}</dd></div>
            </dl>
            <p className="!mt-4 !text-sm !leading-6">{card.note}</p>
          </> : <p className="!text-sm !leading-6">These endpoints do not provide the public IPv4 connections your app needs. Keep NAT or assess another outbound route, even if traffic this month is zero.</p>}
        </div>)}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="button" onClick={async () => {
          const url = new URL(window.location.pathname, window.location.origin);
          url.searchParams.set("network", networkLink(values, needsPublicIpv4));
          url.hash = "cost-calculator";
          try {
            await navigator.clipboard.writeText(url.href);
            setMessage("Link copied with your rates and traffic estimates.");
          } catch {
            setMessage(url.href);
          }
        }}>Copy estimate link</button>
        <a download="fargate-network-costs.csv" className="inline-flex min-h-11 items-center !text-sm"
          href={"data:text/csv;charset=utf-8," + encodeURIComponent(networkCsv(values, needsPublicIpv4))}>Download comparison (CSV)</a>
      </div>
      <p className="!text-sm">Anyone with the link can see the numbers you entered.</p>
      {message && <div role="status" className="my-3 text-sm">
        {message.startsWith("http") ? <label>Copy this link<input readOnly value={message} onFocus={e => e.currentTarget.select()} /></label> : message}
      </div>}
      <h3>Would adding endpoints lower the bill if NAT stays?</h3>
      <p>{costs.breakEvenGb === null
        ? "At these rates, endpoint processing costs as much as or more than NAT processing. Moving traffic to endpoints does not recover any added endpoint hourly charges."
        : costs.breakEvenGb > 1048576
          ? "The break-even point is above 1 PB per month at these rates. Compare AWS’s volume pricing before using this estimate at that scale."
          : <>Keeping every NAT gateway, the designs cost the same at about <strong>{costs.breakEvenGb.toLocaleString("en-US", { maximumFractionDigits: 1 })} GB/month</strong> of AWS service traffic. Above that, endpoint processing savings cover the added endpoint hours. This is separate from replacing NAT entirely.</>}
      </p>
    </>}
    <p className="!text-sm !leading-6">Each design uses one NAT gateway and one public IPv4 address per AZ where NAT is needed, and one interface endpoint per selected service in each AZ where endpoints are needed. Both use an S3 gateway endpoint. Hours apply equally to every connection.</p>
    <p className="!text-sm !leading-6">These are networking estimates, not a full AWS bill. They exclude internet, cross-AZ and cross-region transfer, Fargate, load balancers, storage, service usage, taxes and discounts. One processing rate applies to all endpoint traffic. The default assumes your account’s total regional interface endpoint traffic stays within the first 1 PB monthly tier. Check routing and access before removing NAT.</p>
    <p><TrackedLink to="/aws-cost-optimization#aws-review" eventName="Service Click" eventSource="fargate-calculator-scope">See what the AWS cost review covers</TrackedLink>.</p>
    <p><TrackedLink to="/contact?focus=aws-review" eventName="Service Click" eventSource="fargate-calculator-review">Discuss these costs in a US$500 AWS infrastructure review</TrackedLink>.</p>
  </section>;
}
