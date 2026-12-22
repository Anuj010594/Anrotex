export const volumeRates = { gp3: "0.08", gp2: "0.10", io2: "0.125" };

export const stoppedFields = {
  volumeGb: { label: "Provisioned EBS storage (GB)", initial: "200", max: 1000000, whole: true },
  snapshots: { label: "Standard snapshot storage (GB)", initial: "0", max: 1000000, whole: false },
  addresses: { label: "Retained public IPv4 addresses", initial: "1", max: 10000, whole: true },
  days: { label: "Days stopped", initial: "30", max: 365, whole: true },
  volumeRate: { label: "EBS storage (US$/GB-month)", initial: volumeRates.gp3, max: 100, whole: false },
  snapshotRate: { label: "Snapshots (US$/GB-month)", initial: "0.05", max: 100, whole: false },
  addressRate: { label: "Public IPv4 (US$/address-hour)", initial: "0.005", max: 100, whole: false },
};

export type StoppedField = keyof typeof stoppedFields;
export type StoppedValues = Record<StoppedField, string>;
export const stoppedDefaults = Object.fromEntries(
  Object.entries(stoppedFields).map(([key, field]) => [key, field.initial]),
) as StoppedValues;

export function stoppedCosts(values: StoppedValues) {
  const input = {} as Record<StoppedField, number>;
  const errors: Partial<Record<StoppedField, string>> = {};
  for (const key of Object.keys(stoppedFields) as StoppedField[]) {
    const { max, whole } = stoppedFields[key];
    const n = Number(values[key]);
    if (!values[key].trim() || !Number.isFinite(n) || n < 0 || n > max || (whole && !Number.isInteger(n))) {
      errors[key] = `Enter a ${whole ? "whole " : ""}number from 0 to ${max.toLocaleString("en-US")}.`;
    }
    input[key] = n;
  }
  if (Object.keys(errors).length) return { errors, costs: null };

  const storage = input.volumeGb * input.volumeRate;
  const snapshots = input.snapshots * input.snapshotRate;
  const addresses = input.addresses * input.addressRate * 24 * 30;
  const monthly = storage + snapshots + addresses;
  return { errors, costs: { storage, snapshots, addresses, monthly, period: monthly * input.days / 30 } };
}
