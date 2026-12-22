import { describe, expect, it } from "vitest";
import { stoppedCosts, stoppedDefaults, stoppedFields, volumeRates, type StoppedField } from "./stopped-ec2-costs";

describe("stopped EC2 costs", () => {
  it("reproduces the article and prorates retained resources", () => {
    const costs = stoppedCosts({ ...stoppedDefaults, days: "15" }).costs!;
    expect(costs.storage).toBe(16);
    expect(costs.addresses).toBeCloseTo(3.6);
    expect(costs.monthly).toBeCloseTo(19.60);
    expect(costs.period).toBeCloseTo(9.8);
  });

  it("handles other disk types, incremental snapshots and regional prices", () => {
    const values = { ...stoppedDefaults, volumeRate: volumeRates.gp2, snapshots: "20.5", addresses: "2", days: "31" };
    const costs = stoppedCosts(values).costs!;
    expect(costs.monthly).toBeCloseTo(20 + 1.025 + 7.2);
    expect(costs.period).toBeCloseTo(28.225 * 31 / 30);
    expect(stoppedCosts({ ...values, volumeRate: "0.2", snapshotRate: "0.1", addressRate: "0.01" }).costs?.monthly).toBeCloseTo(56.45);
    expect(stoppedCosts({ ...values, volumeRate: volumeRates.io2 }).costs?.storage).toBe(25);
  });

  it("supports no retained resources or zero elapsed days", () => {
    expect(stoppedCosts({ ...stoppedDefaults, volumeGb: "0", addresses: "0" }).costs?.monthly).toBe(0);
    expect(stoppedCosts({ ...stoppedDefaults, days: "0" }).costs?.period).toBe(0);
  });

  it("withholds totals for invalid or incomplete fields", () => {
    for (const key of Object.keys(stoppedFields) as StoppedField[]) {
      for (const value of ["", "-1", "Infinity", "NaN", "1e12", ...(stoppedFields[key].whole ? ["0.5"] : [])]) {
        const result = stoppedCosts({ ...stoppedDefaults, [key]: value });
        expect(result.costs).toBeNull();
        expect(result.errors[key]).toBeTruthy();
      }
    }
  });
});
