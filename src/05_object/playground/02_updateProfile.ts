export type Profile = {
  name: string;
  age: number;
  role: string;
};

export function updateProfile(profile: Profile, updates: Partial<Profile>): Profile {
  return { ...profile, ...updates };
}
