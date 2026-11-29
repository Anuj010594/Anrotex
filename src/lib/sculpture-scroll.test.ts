import { describe, expect, it } from "vitest";
import { sculptureStage } from "./sculpture-scroll";

describe("mobile sculpture scroll", () => {
  it("opens each service in order with closed gaps between drawers", () => {
    expect([0, 0.2, 0.35, 0.5, 0.65, 0.8, 1].map(sculptureStage))
      .toEqual([null, 0, null, 1, null, 2, null]);
  });
  it("reverses the same sequence when scrolling back", () => {
    expect([1, 0.8, 0.65, 0.5, 0.35, 0.2, 0].map(sculptureStage))
      .toEqual([null, 2, null, 1, null, 0, null]);
  });
  it("closes before arrival, after departure and for invalid positions", () => {
    expect([-1, 0.079, 0.92, 2, NaN, Infinity].map(sculptureStage)).toEqual(Array(6).fill(null));
  });
  it("makes the opening and closing boundaries deterministic", () => {
    expect([0.08, 0.32, 0.38, 0.62, 0.68, 0.92].map(sculptureStage))
      .toEqual([0, null, 1, null, 2, null]);
  });
});
