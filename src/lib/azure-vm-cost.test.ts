import { expect, it } from "vitest";
import { azureVmCost, vmEstimate, vmDefaults, vmCsv, readVmShare, vmShareHash } from "./azure-vm-cost";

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

it("compares a fleet with a 30 day baseline and projects a full year", () => {
  const { costs } = vmEstimate({ ...vmDefaults, count: "3" });
  expect(costs?.full).toBeCloseTo(133.80);
  expect(costs?.scheduled).toBeCloseTo(49.80);
  expect(costs?.saving).toBeCloseTo(84);
  expect(costs?.annual).toBeCloseTo(1022);
  expect(vmEstimate({ ...vmDefaults, days: "30", hours: "24" }).costs?.saving).toBe(0);
  expect(vmEstimate({ ...vmDefaults, days: "0", ip: "0" }).costs?.scheduled).toBe(5);
  expect(vmEstimate({ ...vmDefaults, hours: "7.5", hourly: "0.1" }).costs?.compute).toBe(15);
});

it("round trips numeric estimates, with no query, form data or formulas", () => {
  const values = { ...vmDefaults, count: "2", hourly: "0.12345678" };
  expect(readVmShare(vmShareHash(values))).toEqual(values);
  expect(vmCsv(vmDefaults)).toContain("With schedule (USD per 30 days),16.60");
  for (const hash of ["#azure-calculator=v2,1,2,3,4,5,6", vmShareHash(values) + ",7", "#azure-calculator=v1,1,2,3,4,5"]) {
    expect(readVmShare(hash)).toBeNull();
  }
  for (const invalid of [{ hours: "25" }, { days: "2.5" }, { count: "0" }, { hourly: "" }, { ip: "-1" }, { disk: "=1+1" }, { hourly: "NaN" }]) {
    const input = { ...values, ...invalid };
    expect(vmEstimate(input).costs).toBeNull();
    expect(() => vmCsv(input)).toThrow();
    expect(() => vmShareHash(input)).toThrow();
  }
});
