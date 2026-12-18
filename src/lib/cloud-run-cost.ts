// Cloud Run, us-central1, USD list rates for request-based billing.
export function estimateRun(activeHours: number, requests: number, cpu: number, gib: number) {
  if (!(activeHours >= 0 && activeHours <= 720 && Number.isSafeInteger(requests) && requests >= 0 &&
    [1, 2].includes(cpu) && [0.5, 1, 2].includes(gib))) throw new RangeError("Invalid workload");
  const active = activeHours * 3600;
  const idle = 720 * 3600 - active;
  const cpuActive = active * cpu * 0.000024;
  const memoryActive = active * gib * 0.0000025;
  const requestCost = requests * 0.40 / 1_000_000;
  const zero = cpuActive + memoryActive + requestCost;
  const extra = idle * (cpu + gib) * 0.0000025;
  return { activeCost: cpuActive + memoryActive, requestCost, idle, zero, extra, one: zero + extra };
}
