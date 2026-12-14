import { describe, expect, it } from "vitest";
import { clockTime, delays, methods, replay, scenarios, type Scenario } from "./scaling-replay";
import config from "../content/examples/keda-schedule/scaledobject.json";

describe("Checkout traffic replay", () => {
  it("keeps the weekday start, six-pod floor and limits aligned with the guide", () => {
    expect(config.spec).toMatchObject({ minReplicaCount: 2, maxReplicaCount: 12 });
    expect(config.spec.triggers.find(t => t.type === "cron").metadata).toMatchObject({
      start: "45 8 * * 1-5", end: "0 18 * * 1-5", desiredReplicas: "6"
    });
    expect(clockTime(0)).toBe("08:30");
    expect(clockTime(59)).toBe("09:29");
    const { trace } = replay("early", "Scheduled", 8);
    expect(trace[14].target).toBe(2);
    expect(trace[15]).toMatchObject({ target: 6, ready: 2 });
    expect(trace[22].ready).toBe(2);
    expect(trace[23].ready).toBe(6);
  });

  it("reproduces the article's comparison at eight minutes", () => {
    expect(replay("normal", "Predictive", 8)).toMatchObject({ spareMinutes: 24, missed: 0 });
    expect(replay("normal", "Scheduled", 8)).toMatchObject({ spareMinutes: 88, missed: 0 });
    expect(replay("early", "Scheduled", 8)).toMatchObject({
      requests: 187200, shortMinutes: 3, missed: 3 * 60 * (112 - 40), meanMs: 117
    });
    expect(replay("early", "Predictive", 8)).toMatchObject({ shortMinutes: 9, missed: 38880 });
    expect(replay("early", "Scheduled", 5).missed).toBe(0);
  });

  it("uses observed demand when forecasts are missing and avoids using future traffic", () => {
    for (const delay of delays) {
      expect(replay("missing", "Predictive", delay).trace).toEqual(replay("normal", "Reactive", delay).trace);
      const spike = replay("surge", "Predictive", delay).trace;
      expect(spike[34]).toMatchObject({ needed: 9, ready: 6, target: 6 });
      expect(spike[35].target).toBe(9);
    }
  });

  it("includes the cost of unused capacity when the peak never comes", () => {
    const quiet = replay("quiet", "Reactive", 8);
    expect(quiet).toMatchObject({ requests: 115200, missed: 0, meanMs: 125, spareMinutes: 0 });
    expect(replay("quiet", "Scheduled", 8).spareMinutes).toBe(4 * (60 - 15 - 8));
    expect(replay("quiet", "Predictive", 8).spareMinutes).toBeGreaterThan(0);
  });

  it.each(Object.keys(scenarios) as Scenario[])("accounts for every request on an identical %s trace", scenario => {
    const loads = replay(scenario, "Reactive", 2).trace.map(p => p.rate);
    for (const delay of delays) for (const method of methods) {
      const result = replay(scenario, method, delay);
      expect(result.trace.map(p => p.rate)).toEqual(loads);
      expect(result.trace.every(p => p.ready >= 2 && p.ready <= p.target && p.target <= 12)).toBe(true);
      expect(result.requests).toBe(loads.reduce((a, b) => a + b * 60, 0));
      expect(result.missed).toBe(result.trace.reduce((n, p) => n + Math.max(0, p.rate - p.ready * 20) * 60, 0));
    }
  });
});
