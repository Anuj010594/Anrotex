import { useMemo, useState } from "react";
import { clockTime, delays, methods, replay, scenarios, type Delay, type Method, type Scenario } from "@/lib/scaling-replay";
import TrackedLink from "./TrackedLink";
import "./scaling-replay.css";

type Run = ReturnType<typeof replay>;

const count = (n: number) => n.toLocaleString("en-US");
const missedShare = (run: Run) => (100 * run.missed / run.requests).toFixed(1) + "%";

function steps(run: Run, series: "needed" | "ready") {
  let path = "M0 " + (10 - run.trace[0][series]);
  run.trace.forEach((point, i) => {
    if (i && point[series] !== run.trace[i - 1][series]) path += "H" + i + "V" + (10 - point[series]);
  });
  return path + "H60";
}

function CapacityChart({ run, minute, onMinute }: { run: Run; minute: number; onMinute: (v: number) => void }) {
  const point = run.trace[minute];
  const time = clockTime(minute);
  const cursor = (minute + 0.5) * 100 / 60;
  const readout = time + ", " + point.rate + " requests per second, " + point.needed + " pods needed, " + point.ready + " ready, " + count(point.missed) + " requests missed";
  return <div className="capacity-chart">
    <div className="capacity-key"><span>Pods needed</span><span>Pods ready</span></div>
    <div className="capacity-plot" onClick={event => {
      const box = event.currentTarget.getBoundingClientRect();
      onMinute(Math.min(59, Math.max(0, Math.floor(60 * (event.clientX - box.left) / box.width))));
    }}>
      <svg viewBox="0 0 60 10" preserveAspectRatio="none" aria-hidden="true">
        {run.trace.map(p => p.ready < p.needed &&
          <rect key={p.minute} x={p.minute} y={10 - p.needed} width="1" height={p.needed - p.ready} fill="#d79056" fillOpacity=".33" />)}
        <path d={steps(run, "ready")} stroke="#85daca" strokeWidth="4" fill="none" vectorEffect="non-scaling-stroke" />
        <path d={steps(run, "needed")} stroke="#ffc887" strokeWidth="2.5" strokeDasharray="6 4" fill="none" vectorEffect="non-scaling-stroke" />
      </svg>
      {[0, 2, 4, 6, 8, 10].map(n => <span aria-hidden="true" key={n} style={{ bottom: n * 10 + "%" }}>{n}</span>)}
      <div className="capacity-cursor" style={{ left: cursor + "%" }} />
    </div>
    <div className="capacity-axis" aria-hidden="true"><span>08:30</span><span>09:00</span><span>09:30</span></div>
    <input aria-label="Time in the simulation" aria-valuetext={readout} type="range" min={0} max={59} value={minute}
      onChange={event => onMinute(event.target.valueAsNumber)} />
    <div className="capacity-reading">
      <b>{time}</b><span>{point.rate} requests/s</span><span>{point.needed} needed · {point.ready} ready</span>
      <span>{count(point.missed)} missed this minute</span>
    </div>
  </div>;
}

export default function ScalingReplay() {
  const [scenario, setScenario] = useState<Scenario>("early");
  const [delay, setDelay] = useState<Delay>(8);
  const [method, setMethod] = useState<Method>("Scheduled");
  const [minute, setMinute] = useState(20);
  const runs = useMemo(() => methods.map(name => replay(scenario, name, delay)), [scenario, delay]);
  const run = runs[methods.indexOf(method)];
  const rows: [string, (r: Run) => string][] = [
    ["Time short of pods", r => r.shortMinutes + " min"],
    ["Missed requests", r => missedShare(r)],
    ["Mean response", r => r.meanMs + " ms"],
    ["Spare pod minutes", r => count(r.spareMinutes)],
  ];

  return <section aria-labelledby="scaling-comparison">
    <h2 id="scaling-comparison" className="!pt-0">What if the morning rush starts early?</h2>
    <p>At 08:45 a schedule asks for six pods. They take eight minutes to start. If traffic jumps at 08:50, the checkout service spends three minutes short of capacity. A forecast based on a typical 09:00 peak reacts even later.</p>
    <div className="scaling-replay">
      <div className="capacity-settings">
        <label>Simulated traffic
          <select value={scenario} onChange={e => {
            const next = e.target.value as Scenario;
            setScenario(next);
            setMinute(next === "early" ? 20 : next === "surge" ? 34 : 30);
          }}>
            {Object.entries(scenarios).map(([key, name]) => <option key={key} value={key}>{name}</option>)}
          </select>
        </label>
        <label>Pod startup time
          <select value={delay} onChange={e => setDelay(Number(e.target.value) as Delay)}>
            {delays.map(d => <option key={d} value={d}>{d} minutes</option>)}
          </select>
        </label>
      </div>
      <div className="capacity-methods" role="group" aria-label="Scaling method on chart">
        {methods.map(name => <button type="button" key={name} aria-pressed={name === method}
          onClick={() => setMethod(name)}>{name}</button>)}
      </div>
      <CapacityChart run={run} minute={minute} onMinute={setMinute} />
      <p className="capacity-summary" aria-live="polite" aria-atomic="true">
        {method} scaling missed {count(run.missed)} of {count(run.requests)} requests in this hour.
        {scenario === "missing" && " Without a forecast, predictive scaling uses live traffic alone."}
      </p>
      <table>
        <caption className="sr-only">One hour of simulated checkout traffic</caption>
        <thead><tr><th scope="col">In one hour</th>{methods.map(name => <th key={name} scope="col">{name}</th>)}</tr></thead>
        <tbody>{rows.map(([label, value]) => <tr key={label}><th scope="row">{label}</th>
          {runs.map(r => <td key={r.method} data-selected={r.method === method}>{value(r)}</td>)}</tr>)}</tbody>
      </table>
      <p className="capacity-note">Each pod can serve 20 requests per second in this simulation. The shaded gap shows when demand exceeds capacity. Response time counts completed requests only. One spare pod minute means one extra pod stood ready for a minute.</p>
      <details>
        <summary>How to repeat the simulation</summary>
        <p>All three methods use the same hour of simulated traffic from 08:30 to 09:30. Start with two ready pods and a limit of twelve. Each minute, use the previous minute’s request rate to choose the number needed. Keep the highest target from this minute and the previous five. New pods take the selected time to become ready.</p>
        <p><strong>Traffic.</strong> Start at 32 requests per second. Raise that to 112 for 15 minutes at 09:00, or 08:50 for an early peak. The spike reaches 172 from 09:04 until 09:09. A quiet day stays at 32.</p>
        <p><strong>Capacity.</strong> Divide each second’s requests into four equal bursts, 250 ms apart. Each pod serves one request every 50 ms. That gives each pod five requests per burst. Count anything still waiting at the next burst as missed.</p>
        <p><strong>Scaling.</strong> Reactive scaling uses observed traffic. Scheduled scaling also keeps a target of at least six from 08:45. Predictive scaling looks ahead by the startup time and uses the higher of observed and predicted demand.</p>
        <p><strong>Forecast.</strong> For each minute take the middle request rate from three earlier simulated days. Their 15-minute peaks start at 08:59, 09:00 and 09:01 at 108, 116 and 120 requests per second respectively. Outside the peaks each runs at 32.</p>
        <p>This model uses request counts. The KEDA example below uses CPU. To choose a schedule for your cluster, measure startup time, response times and errors with your own workload.</p>
      </details>
    </div>
    <p>Do requests slow down while your pods are starting? We can check where the delay occurs and test when scaling should begin. <TrackedLink to="/kubernetes-scaling#review-scope" eventName="Service Click" eventSource="scaling-comparison-review">See what a cluster review covers</TrackedLink> or <TrackedLink to="/contact?focus=kubernetes" eventSource="scaling-comparison-enquiry">tell us about your traffic peaks</TrackedLink>.</p>
  </section>;
}
