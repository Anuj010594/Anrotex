import { expect, it } from "vitest";
import { azureVmCost } from "./azure-vm-cost";

it("separates retained resources from time on a host", () => {
  const monthly = (hours: number) => azureVmCost(hours, 0.05, 5, 0.005);
  expect(monthly(720).total).toBeCloseTo(44.60);
  expect(monthly(0).total).toBeCloseTo(8.60);
  expect(monthly(160).total).toBeCloseTo(16.60);
  expect(monthly(160).difference).toBeCloseTo(28);
  expect(monthly(720).difference).toBe(0);
  expect(azureVmCost(0, 1, 0, 0).total).toBe(0);
  for (const value of [-1, NaN, Infinity, 721]) expect(() => monthly(value)).toThrow();
});
