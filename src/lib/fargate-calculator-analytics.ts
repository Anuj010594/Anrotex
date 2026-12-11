import { GA4_CONFIGURED, getAnalyticsConsent, trackEvent } from "./analytics";
import { calculateNetworkCosts, defaultNetworkCostValues, type NetworkCostField, type NetworkCostValues } from "./fargate-network-costs";

// One use per mounted calculator, after a valid change with consent. Never send the inputs.
export function createFargateCalculatorTracker() {
  let recorded = false;
  return (values: NetworkCostValues, needsPublicIpv4: boolean) => {
    if (recorded || !GA4_CONFIGURED || getAnalyticsConsent() !== "granted") return;
    const changed = needsPublicIpv4 || (Object.keys(values) as NetworkCostField[])
      .some(key => Number(values[key]) !== Number(defaultNetworkCostValues[key]));
    if (!changed || !calculateNetworkCosts(values, needsPublicIpv4).costs) return;
    recorded = trackEvent("Calculator Used", { source: "fargate-network-calculator" }) === true;
  };
}
