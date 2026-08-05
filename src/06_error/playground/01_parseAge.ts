export function parseAge(value: string): number {
  const age = Number(value);
  if (!value.trim() || !Number.isInteger(age) || age < 0 || age > 120) {
    throw new Error("Age must be a whole number between 0 and 120");
  }
  return age;
}
