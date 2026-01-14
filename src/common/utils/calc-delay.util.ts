export function calcDelayFromScheduledAt(scheduledAt: Date | string): number {
  const target =
    scheduledAt instanceof Date ? scheduledAt : new Date(scheduledAt);

  const diff = target.getTime() - Date.now();

  // если время уже прошло — выполняем сразу
  return diff > 0 ? diff : 0;
}
