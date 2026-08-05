export type Profile = { id: string; name: string };

export function getProfile(id: string): Profile {
  return { id, name: "real profile" };
}
