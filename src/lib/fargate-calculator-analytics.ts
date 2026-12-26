import { createCalculatorTracker } from "./calculator-analytics";
import { calculateNetworkCosts, defaultNetworkCostValues, type NetworkCostField, type NetworkCostValues } from "./fargate-network-costs";

// One use per mounted calculator, after a valid change with consent. Never send the inputs.
export function createFargateCalculatorTracker() {
  const record = createCalculatorTracker("fargate-network-calculator");
  return (values: NetworkCostValues, needsPublicIpv4: boolean) => {
    const changed = needsPublicIpv4 || (Object.keys(values) as NetworkCostField[])
      .some(key => Number(values[key]) !== Number(defaultNetworkCostValues[key]));
    record(changed && !!calculateNetworkCosts(values, needsPublicIpv4).costs);
  };
}
