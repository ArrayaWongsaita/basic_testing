export function validateUsername(value: string): true {
  if (!/^[a-z0-9_]{3,12}$/.test(value)) {
    throw new Error("Username must be 3-12 lowercase characters");
  }
  return true;
}
