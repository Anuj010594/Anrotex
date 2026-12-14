import config from "../content/examples/keda-schedule/scaledobject.json";

export const scenarios = {
  normal: "Peak at 09:00",
  early: "Peak ten minutes early",
  surge: "Unexpected spike at 09:04",
  quiet: "Peak never arrives",
  missing: "Forecast unavailable",
};
export type Scenario = keyof typeof scenarios;
export const methods = ["Reactive", "Scheduled", "Predictive"] as const;
export type Method = typeof methods[number];
export const delays = [2, 5, 8] as const;
export type Delay = typeof delays[number];

const { minReplicaCount: minimum, maxReplicaCount: maximum, triggers, advanced } = config.spec;
const scheduledFloor = Number(triggers.find(t => t.type === "cron")!.metadata.desiredReplicas);
const hold = advanced.horizontalPodAutoscalerConfig.behavior.scaleDown.stabilizationWindowSeconds / 60;
const intervalMs = 250;
const serviceMs = 50;
const intervalsPerMinute = 60000 / intervalMs;
const slots = intervalMs / serviceMs;

export function clockTime(minute: number) {
  const time = 8 * 60 + 30 + minute;
  return [Math.floor(time / 60), time % 60].map(n => String(n).padStart(2, "0")).join(":");
}

// Each day has a 15-minute peak. Only the three earlier days inform the forecast.
const traffic = (minute: number, start: number, rate: number) =>
  minute >= start && minute < start + 15 ? rate : 32;

function forecast(minute: number) {
  return [traffic(minute, 29, 108), traffic(minute, 30, 116), traffic(minute, 31, 120)]
    .sort((a, b) => a - b)[1];
}

function load(scenario: Scenario, minute: number) {
  if (scenario === "quiet") return 32;
  if (scenario === "surge" && minute >= 34 && minute < 39) return 172;
  return traffic(minute, scenario === "early" ? 20 : 30, 112);
}

const podsFor = (rate: number) => Math.ceil(rate * intervalMs / (1000 * slots));

export function replay(scenario: Scenario, method: Method, delay: Delay) {
  // Earliest ready pods stay when the target falls. Later pods may still be starting.
  const readyAt: number[] = Array(minimum).fill(0);
  const targets: number[] = [];
  let missed = 0, requests = 0, responseMs = 0, spareMinutes = 0, shortMinutes = 0;

  const trace = Array.from({ length: 60 }, (_, minute) => {
    const rate = load(scenario, minute);
    const needed = podsFor(rate);
    const observed = podsFor(load(scenario, minute - 1));
    const planned = method === "Scheduled" && minute >= 15 ? scheduledFloor
      : method === "Predictive" && scenario !== "missing" ? podsFor(forecast(minute + delay))
      : minimum;
    targets.push(Math.min(maximum, Math.max(minimum, observed, planned)));
    const target = Math.max(...targets.slice(-hold - 1));
    while (readyAt.length < target) readyAt.push(minute + delay);
    readyAt.length = target;
    const ready = readyAt.filter(t => t <= minute).length;

    // Identical bursts repeat each quarter second. Serve one request per pod per
    // 50 ms round, counting only requests that finish by the 250 ms deadline.
    let waiting = rate * intervalMs / 1000;
    requests += waiting * intervalsPerMinute;
    for (let round = 1; round <= slots && waiting > 0; round++) {
      const served = Math.min(ready, waiting);
      responseMs += served * round * serviceMs * intervalsPerMinute;
      waiting -= served;
    }
    missed += waiting * intervalsPerMinute;
    spareMinutes += Math.max(0, ready - needed);
    if (ready < needed) shortMinutes++;
    return { minute, rate, needed, ready, target, missed: waiting * intervalsPerMinute };
  });

  return { method, trace, requests, missed, shortMinutes, spareMinutes,
    meanMs: Math.round(responseMs / (requests - missed)) };
}
