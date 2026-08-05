export type PrivateProfile = {
  name: string;
  role: string;
  secret?: string;
};

export function removePrivateField(profile: PrivateProfile): Omit<PrivateProfile, "secret"> {
  const { secret: _secret, ...publicProfile } = profile;
  return publicProfile;
}
