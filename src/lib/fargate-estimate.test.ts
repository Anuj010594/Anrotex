import { describe, expect, it } from "vitest";
import { calculateNetworkCosts, defaultNetworkCostValues, networkCsv, networkLink, networkPresets, readNetworkLink } from "./fargate-network-costs";

describe("Fargate estimates", () => {
  it("shares all traffic and rate settings without dropping a required public route", () => {
    for (const { awsGb, internetGb } of networkPresets) {
      const values = { ...defaultNetworkCostValues, zones: "3", awsGb, internetGb, endpointHourly: "0.017" };
      const needsPublicIpv4 = internetGb !== "0";
      expect(readNetworkLink(networkLink(values, needsPublicIpv4))).toEqual({ values, needsPublicIpv4 });
      expect(calculateNetworkCosts(values, needsPublicIpv4).costs?.endpoints === null).toBe(needsPublicIpv4);
    }
    expect(readNetworkLink(networkLink(defaultNetworkCostValues, true))?.needsPublicIpv4).toBe(true);
  });

  it("rejects malformed links and out-of-bounds inputs", () => {
    const valid = networkLink(defaultNetworkCostValues, false);
    for (const s of ["", valid.slice(3), valid + ",0", valid.replace("v1", "v2"), valid.replace(",2,", ",7,"), valid.replace(",2,", ",,"),
      valid.replace(",2,", ",=1+1,"), valid.replace(",2,", ",-2,"), valid.replace(",2,", ",2.5,")]) {
      expect(readNetworkLink(s)).toBeNull();
    }
  });

  it("exports matching comparison totals, rates and exclusions", () => {
    const csv = networkCsv(defaultNetworkCostValues, false);
    expect(csv).toContain("NAT gateways,73.00,4.50,77.50");
    expect(csv).toContain("Interface endpoints,58.40,1.00,59.40");
    expect(csv).toContain("1668.57");
    const publicApi = networkCsv({ ...defaultNetworkCostValues, internetGb: "20" }, true);
    expect(publicApi).toContain("Unavailable");
    expect(publicApi).toContain("133.30");
    expect(publicApi).toContain("Public IPv4 required,Yes");
    expect(networkCsv({ ...defaultNetworkCostValues, awsGb: "=1+1" }, false)).toBe("");
  });
});
