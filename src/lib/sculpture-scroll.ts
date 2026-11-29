export function sculptureStage(progress: number): number | null {
  return Number.isFinite(progress) && progress >= 0 && progress < 1
    ? Math.floor(progress * 3)
    : null;
}

export function sculptureDrawerAmounts(progress: number): number[] {
  return [0, 1, 2].map(index => {
    const phase = progress * 3 - index;
    if (!Number.isFinite(phase) || phase <= 0 || phase >= 1) return 0;
    const ramp = Math.min(1, phase / 0.28, (1 - phase) / 0.28);
    return ramp * ramp * (3 - 2 * ramp);
  });
}
