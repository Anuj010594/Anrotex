export const networkCostFields = {
  zones: { label: "Availability Zones", value: "2", min: 1, max: 6, whole: true },
  services: { label: "Interface endpoint services per AZ", value: "4", min: 1, max: 100, whole: true },
  hours: { label: "Hours per month", value: "730", min: 1, max: 744, whole: true },
  awsGb: { label: "AWS service traffic (GB/month)", value: "100", min: 0, max: 1048576, whole: false },
  internetGb: { label: "Public IPv4 traffic (GB/month)", value: "0", min: 0, max: 1048576, whole: false },
  natHourly: { label: "NAT gateway (US$/hour)", value: "0.045", min: 0, max: 100, whole: false },
  ipv4Hourly: { label: "Public IPv4 address (US$/hour)", value: "0.005", min: 0, max: 100, whole: false },
  natPerGb: { label: "NAT processing (US$/GB)", value: "0.045", min: 0, max: 100, whole: false },
  endpointHourly: { label: "Interface endpoint (US$/AZ/hour)", value: "0.01", min: 0, max: 100, whole: false },
  endpointPerGb: { label: "Endpoint processing (US$/GB)", value: "0.01", min: 0, max: 100, whole: false },
};

export type NetworkCostField = keyof typeof networkCostFields;
export type NetworkCostValues = Record<NetworkCostField, string>;
export const defaultNetworkCostValues = Object.fromEntries(
  Object.entries(networkCostFields).map(([key, field]) => [key, field.value]),
) as NetworkCostValues;

export function calculateNetworkCosts(values: NetworkCostValues, needsPublicIpv4: boolean) {
  const inputs = {} as Record<NetworkCostField, number>;
  const errors: Partial<Record<NetworkCostField, string>> = {};
  for (const key of Object.keys(networkCostFields) as NetworkCostField[]) {
    const field = networkCostFields[key];
    const value = Number(values[key]);
    if (!values[key].trim() || !Number.isFinite(value) || value < field.min || value > field.max || (field.whole && !Number.isInteger(value))) {
      errors[key] = `Enter ${field.whole ? "a whole number" : "a number"} from ${field.min.toLocaleString("en-US")} to ${field.max.toLocaleString("en-US")}.`;
    }
    inputs[key] = value;
  }
  if (Object.keys(errors).length) return { errors, costs: null };

  const { zones, services, hours, awsGb, natHourly, ipv4Hourly, natPerGb, endpointHourly, endpointPerGb } = inputs;
  const internetGb = needsPublicIpv4 ? inputs.internetGb : 0;
  const natFixed = zones * hours * (natHourly + ipv4Hourly);
  const endpointFixed = zones * services * hours * endpointHourly;
  const subtotal = (fixed: number, processing: number) => ({ fixed, processing, total: fixed + processing });
  const perGbSaving = natPerGb - endpointPerGb;

  return {
    errors,
    costs: {
      nat: subtotal(natFixed, (awsGb + internetGb) * natPerGb),
      endpoints: needsPublicIpv4 ? null : subtotal(endpointFixed, awsGb * endpointPerGb),
      combined: subtotal(natFixed + endpointFixed, awsGb * endpointPerGb + internetGb * natPerGb),
      // This threshold keeps every NAT gateway; it is not the cost of replacing them.
      breakEvenGb: perGbSaving > 0 ? endpointFixed / perGbSaving : null,
    },
  };
}

export const networkPresets = [
  { label: "Small app", awsGb: "25", internetGb: "0" },
  { label: "Growing app", awsGb: "500", internetGb: "20" },
  { label: "High traffic", awsGb: "2000", internetGb: "20" },
];

// Keep the field order stable for links saved by readers.
const linkFields: NetworkCostField[] = [
  "zones", "services", "hours", "awsGb", "internetGb",
  "natHourly", "ipv4Hourly", "natPerGb", "endpointHourly", "endpointPerGb",
];

export function networkLink(values: NetworkCostValues, needsPublicIpv4: boolean) {
  return ["v1", Number(needsPublicIpv4), ...linkFields.map(key => Number(values[key]))].join(",");
}

export function readNetworkLink(encoded: string) {
  if (encoded.length > 320) return null;
  const [version, flag, ...numbers] = encoded.split(",");
  if (version !== "v1" || !/^[01]$/.test(flag) || numbers.length !== linkFields.length ||
    numbers.some(value => !/^\d+(?:\.\d+)?(?:e-\d+)?$/.test(value))) return null;
  const values = Object.fromEntries(linkFields.map((key, i) => [key, numbers[i]])) as NetworkCostValues;
  const needsPublicIpv4 = flag === "1";
  if ((!needsPublicIpv4 && Number(values.internetGb)) || !calculateNetworkCosts(values, needsPublicIpv4).costs) return null;
  return { values, needsPublicIpv4 };
}

export function networkCsv(values: NetworkCostValues, needsPublicIpv4: boolean) {
  const { costs } = calculateNetworkCosts(values, needsPublicIpv4);
  if (!costs) return "";
  const row = (name: string, cost: typeof costs.nat) =>
    [name, cost.fixed.toFixed(2), cost.processing.toFixed(2), cost.total.toFixed(2)];
  return [
    ["Monthly Fargate networking estimates (USD)", "Hours and addresses", "Data processing", "Total"],
    row("NAT gateways", costs.nat),
    costs.endpoints ? row("Interface endpoints", costs.endpoints) : ["Interface endpoints", "Public IPv4 route required", "", "Unavailable"],
    row("NAT and endpoints", costs.combined),
    ["Break-even GB/month when keeping NAT", costs.breakEvenGb?.toFixed(2) ?? "No processing savings"],
    ["Public IPv4 required", needsPublicIpv4 ? "Yes" : "No"],
    ...linkFields.map(key => [networkCostFields[key].label, Number(values[key])]),
    ["Excludes transfer fees and other AWS services and taxes. Assumes one endpoint processing tier."],
  ].map(fields => fields.join(",")).join("\r\n");
}
