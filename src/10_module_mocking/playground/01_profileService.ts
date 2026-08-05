import { getProfile } from "./01_profileRepository.js";

export function profileLabel(id: string): string {
  const profile = getProfile(id);
  return `${profile.name} (${profile.id})`;
}
