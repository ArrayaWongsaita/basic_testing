import { isEnabled } from "./04_flags.js";

export function featureIsAvailable(name: string): boolean {
  return isEnabled(name);
}
