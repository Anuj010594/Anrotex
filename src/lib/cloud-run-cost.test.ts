import { expect, it } from "vitest";
import { estimateRun } from "./cloud-run-cost";

it("charges only minimum instances for idle time under request-based billing", () => {
  const idle = estimateRun(0, 0, 1, 0.5);
  expect(idle.zero).toBe(0);
  expect(idle.extra).toBeCloseTo(9.72);
  expect(estimateRun(720, 2000000, 1, 0.5).extra).toBe(0);
  expect(estimateRun(0, 0, 2, 2).extra).toBeCloseTo(25.92);
});

it("keeps active and idle seconds separate", () => {
  const price = estimateRun(20, 100000, 1, 0.5);
  expect(price.activeCost).toBeCloseTo(1.818);
  expect(price.requestCost).toBeCloseTo(0.04);
  expect(price.zero).toBeCloseTo(1.858);
  expect(price.extra).toBeCloseTo(9.45);
  expect(price.one).toBeCloseTo(11.308);
  for (const bad of [NaN, -1, 721, Infinity]) expect(() => estimateRun(bad, 0, 1, 0.5)).toThrow();
  expect(() => estimateRun(2, 1.5, 1, 1)).toThrow();
});
