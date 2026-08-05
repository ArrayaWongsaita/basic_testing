let count = 0;

export function increment(): number {
  count += 1;
  return count;
}

export function currentCount(): number {
  return count;
}

export function resetCount(): void {
  count = 0;
}
