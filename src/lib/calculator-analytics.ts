import { GA4_CONFIGURED, getAnalyticsConsent, trackEvent } from "./analytics";

type Calculator = "azure-vm-calculator" | "stopped-ec2-calculator" | "cloud-run-calculator" | "fargate-network-calculator";

// One valid edit per mounted calculator. Never pass input values or shared links.
export function createCalculatorTracker(source: Calculator) {
  let recorded = false;
  return (validChange: boolean) => {
    if (!validChange || recorded || !GA4_CONFIGURED || getAnalyticsConsent() !== "granted") return;
    recorded = trackEvent("Calculator Used", { source }) === true;
  };
}
