export const monthHours = 30 * 24;

// Both scenarios keep the same managed disks and public IP for the entire period.
export function azureVmCost(hoursAllocated: number, hourly: number, disk: number, ipHourly: number) {
  if (![hoursAllocated, hourly, disk, ipHourly].every(n => Number.isFinite(n) && n >= 0)
    || hoursAllocated > monthHours) throw new RangeError("Invalid hours or price");
  const network = ipHourly * monthHours;
  const retained = disk + network;
  const compute = hoursAllocated * hourly;
  return { compute, network, total: compute + retained, retained, difference: (monthHours - hoursAllocated) * hourly };
}

export const vmFields = {
  count: { label: "Number of VMs", initial: "1", min: 1, max: 10000, whole: true },
  hourly: { label: "Compute per VM (US$/hour)", initial: "0.05", min: 0, max: 10000, whole: false },
  disk: { label: "Disks per VM (US$/30 days)", initial: "5", min: 0, max: 1000000, whole: false },
  ip: { label: "Public IPs per VM (US$/hour)", initial: "0.005", min: 0, max: 100, whole: false },
  days: { label: "Days in use out of 30", initial: "20", min: 0, max: 30, whole: true },
  hours: { label: "Hours per day in use", initial: "8", min: 0, max: 24, whole: false },
};
export type VmKey = keyof typeof vmFields;
export type VmInputs = Record<VmKey, string>;
export const vmKeys = Object.keys(vmFields) as VmKey[];
export const vmDefaults = Object.fromEntries(vmKeys.map(k => [k, vmFields[k].initial])) as VmInputs;

export function vmEstimate(values: VmInputs) {
  const errors: Partial<Record<VmKey, string>> = {};
  const numbers = {} as Record<VmKey, number>;
  for (const key of vmKeys) {
    const { min, max, whole } = vmFields[key];
    const n = Number(values[key]);
    if (!/^(?:\d{1,8}(?:\.\d{0,8})?|\.\d{1,8})$/.test(values[key]) || n < min || n > max || (whole && !Number.isInteger(n))) {
      errors[key] = whole ? `Enter a whole number from ${min} to ${max}.` : `Enter ${min} to ${max} with up to 8 decimal places.`;
    }
    numbers[key] = n;
  }
  if (Object.keys(errors).length) return { errors, costs: null };
  const { count, hours, days, hourly, disk, ip } = numbers;
  const allocated = days * hours;
  const unit = azureVmCost(allocated, hourly, disk, ip);
  const saving = count * unit.difference;
  return { errors, costs: {
    allocated, compute: count * unit.compute, disks: count * disk, ips: count * unit.network,
    full: count * (unit.retained + monthHours * hourly), scheduled: count * unit.total,
    saving, annual: saving * 365 / 30,
  }};
}

export const vmAnchor = "#azure-calculator";
export function vmShareHash(values: VmInputs) {
  if (!vmEstimate(values).costs) throw new RangeError("Check the estimate first.");
  return vmAnchor + "=v1," + vmKeys.map(k => values[k]).join(",");
}

export function readVmShare(hash: string) {
  if (!hash.startsWith(vmAnchor + "=v1,") || hash.length > 150) return null;
  const fields = hash.split(",").slice(1);
  if (fields.length !== vmKeys.length) return null;
  const values = Object.fromEntries(vmKeys.map((k, i) => [k, fields[i]])) as VmInputs;
  return vmEstimate(values).costs ? values : null;
}

export function vmCsv(values: VmInputs) {
  const { costs } = vmEstimate(values);
  if (!costs) throw new RangeError("Check the estimate first.");
  return [
    "Azure VM cost comparison,Value",
    ...vmKeys.map(k => vmFields[k].label + "," + values[k]),
    "Allocated hours per VM," + Number(costs.allocated.toFixed(8)),
    "Compute (USD)," + costs.compute.toFixed(2),
    "Disks (USD)," + costs.disks.toFixed(2),
    "Public IPs (USD)," + costs.ips.toFixed(2),
    "Always allocated (USD per 30 days)," + costs.full.toFixed(2),
    "With schedule (USD per 30 days)," + costs.scheduled.toFixed(2),
    "Potential savings (USD per 30 days)," + costs.saving.toFixed(2),
    "Projected savings (USD per 365 days)," + costs.annual.toFixed(2),
    "Assumptions,Same 30-day usage pattern at pay-as-you-go rates with disks and IPs retained throughout",
  ].join("\r\n");
}
