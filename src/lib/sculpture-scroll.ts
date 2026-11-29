export function sculptureStage(progress: number): number | null {
  const windows = [[0.08, 0.32], [0.38, 0.62], [0.68, 0.92]];
  const stage = windows.findIndex(([start, end]) => progress >= start && progress < end);
  return stage < 0 ? null : stage;
}
