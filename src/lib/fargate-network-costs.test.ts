import { execFileSync } from "node:child_process";
import { describe, expect, it } from "vitest";
import { calculateNetworkCosts, defaultNetworkCostValues, type NetworkCostValues } from "./fargate-network-costs";

const calculate = (changes: Partial<NetworkCostValues> = {}, publicIpv4 = false) =>
  calculateNetworkCosts({ ...defaultNetworkCostValues, ...changes }, publicIpv4);

describe("Fargate networking calculator", () => {
  it("matches the independently calculated Python example shown in the guide", () => {
    const awsOnly = calculate().costs!;
    const external = calculate({ internetGb: "20" }, true).costs!;
    const python = execFileSync("python3", ["-B", "src/content/examples/fargate_network_costs.py"], { encoding: "utf8" });
    expect(python.trim().split("\n").map(line => Number(line.split("US$")[1])))
      .toEqual([awsOnly.nat, awsOnly.endpoints!, external.nat, external.combined].map(cost => Number(cost.total.toFixed(2))));
  });

  it("retains hourly and address charges with no traffic", () => {
    const costs = calculate({ awsGb: "0" }).costs!;
    expect(costs.nat.total).toBeCloseTo(73);
    expect(costs.endpoints!.total).toBeCloseTo(58.4);
    expect(costs.combined.total).toBeCloseTo(131.4);
    expect(costs.nat.processing).toBe(0);
  });

  it("requires an outbound route even when an external API has no traffic yet", () => {
    expect(calculate({}, true).costs!.endpoints).toBeNull();
    expect(calculate({ internetGb: "20" }, true).costs!.nat.total).toBeCloseTo(78.4);
    expect(calculate({ internetGb: "20" }, false).costs!.nat.total).toBeCloseTo(77.5);
  });

  it("counts AWS traffic once, rather than multiplying it by AZs or services", () => {
    const costs = calculate({ zones: "3", services: "5", hours: "720", awsGb: "2000" }).costs!;
    expect(costs.nat.fixed).toBeCloseTo(108);
    expect(costs.endpoints!.fixed).toBeCloseTo(108);
    expect(costs.nat.processing).toBeCloseTo(90);
    expect(costs.endpoints!.processing).toBeCloseTo(20);
  });

  it("uses edited prices, including fractional traffic, without rounding each input", () => {
    const costs = calculate({ zones: "1", services: "2", hours: "720", awsGb: "12.5", internetGb: "2.5", natHourly: "0.06", ipv4Hourly: "0.007", natPerGb: "0.05", endpointHourly: "0.012", endpointPerGb: "0.015" }, true).costs!;
    expect(costs.nat.total).toBeCloseTo(48.99);
    expect(costs.combined.total).toBeCloseTo(65.8325, 4);
  });

  it("calculates the break-even point for adding endpoints while keeping NAT", () => {
    expect(calculate().costs!.breakEvenGb).toBeCloseTo(1668.57142857);
    const below = calculate({ awsGb: "1668" }).costs!;
    const above = calculate({ awsGb: "1669" }).costs!;
    expect(below.combined.total).toBeGreaterThan(below.nat.total);
    expect(above.combined.total).toBeLessThan(above.nat.total);
    const high = calculate({ awsGb: "2000" }, true).costs!;
    expect(high.nat.total - high.combined.total).toBeCloseTo(11.6);
  });

  it("does not invent a break-even point when endpoint processing costs as much or more", () => {
    for (const endpointPerGb of ["0.045", "0.05"]) expect(calculate({ endpointPerGb }).costs!.breakEvenGb).toBeNull();
    expect(calculate({ endpointHourly: "0" }).costs!.breakEvenGb).toBe(0);
  });

  it("rejects blank, non-finite, negative, fractional counts and out-of-range inputs", () => {
    for (const key of Object.keys(defaultNetworkCostValues) as (keyof NetworkCostValues)[]) {
      for (const value of ["", " ", "NaN", "Infinity", "-1", "1e100"]) {
        const result = calculate({ [key]: value });
        expect(result.costs).toBeNull();
        expect(result.errors[key]).toBeTruthy();
      }
    }
    for (const key of ["zones", "services", "hours"] as const) {
      expect(calculate({ [key]: "1.5" }).errors[key]).toBeTruthy();
      expect(calculate({ [key]: "0" }).errors[key]).toBeTruthy();
    }
    expect(calculate({ awsGb: "1048577" }).costs).toBeNull();
    expect(calculate({ awsGb: "1048576", hours: "744" }).costs).not.toBeNull();
  });
});
