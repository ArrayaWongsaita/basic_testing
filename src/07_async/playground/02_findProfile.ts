export type Profile = { id: string; name: string };

export async function findProfile(id: string, profiles: Profile[]): Promise<Profile> {
  const profile = profiles.find((candidate) => candidate.id === id);
  if (!profile) {
    throw new Error("Profile not found");
  }
  return profile;
}
