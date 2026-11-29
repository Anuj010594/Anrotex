import { describe, expect, it } from "vitest";
import { sculptureDrawerAmounts, sculptureStage } from "./sculpture-scroll";

describe("mobile sculpture scroll", () => {
  it("keeps a service panel available throughout the scroll sequence", () => {
    expect([0, 0.2, 0.35, 0.5, 0.65, 0.8, 1].map(sculptureStage))
      .toEqual([0, 0, 1, 1, 1, 2, null]);
  });
  it("reverses the same sequence when scrolling back", () => {
    expect([1, 0.8, 0.65, 0.5, 0.35, 0.2, 0].map(sculptureStage))
      .toEqual([null, 2, 1, 1, 1, 0, 0]);
  });
  it("closes before arrival, after departure and for invalid positions", () => {
    expect([-1, -0.001, 1, 2, NaN, Infinity].map(sculptureStage)).toEqual(Array(6).fill(null));
  });
  it("makes the opening and closing boundaries deterministic", () => {
    expect([0, 1 / 3, 2 / 3, 1].map(sculptureStage)).toEqual([0, 1, 2, null]);
  });
  it("moves each drawer progressively, holds it open, then closes it", () => {
    for (let index = 0; index < 3; index++) {
      const positions = [0, 0.14, 0.4, 0.6, 0.86, 1].map(phase => sculptureDrawerAmounts((index + phase) / 3)[index]);
      [0, 0.5, 1, 1, 0.5, 0].forEach((expected, step) => expect(positions[step]).toBeCloseTo(expected));
    }
  });
  it("has no movement jumps at service boundaries and never opens two drawers", () => {
    for (let step = 0; step <= 1000; step++) {
      const amounts = sculptureDrawerAmounts(step / 1000);
      expect(amounts.every(value => value >= 0 && value <= 1)).toBe(true);
      expect(amounts.filter(value => value > 0).length).toBeLessThanOrEqual(1);
      const previous = sculptureDrawerAmounts((step - 1) / 1000);
      amounts.forEach((value, index) => expect(Math.abs(value - previous[index])).toBeLessThan(0.02));
    }
    for (const progress of [-1, 1, 2, NaN, Infinity]) expect(sculptureDrawerAmounts(progress)).toEqual([0, 0, 0]);
  });
});
