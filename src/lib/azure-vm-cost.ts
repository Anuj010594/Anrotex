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
