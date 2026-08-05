export function requirePositive(value: number): number {
  if (value <= 0) {
    throw new RangeError("Value must be positive");
  }
  return value;
}
