export type Clock = {
  now: () => Date;
};

export function formatWithClock(clock: Clock): string {
  return `Today: ${clock.now().toISOString().slice(0, 10)}`;
}
