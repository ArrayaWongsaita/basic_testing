export type Preferences = {
  theme: string;
  language: string;
  notifications: boolean;
};

export type PreferenceProfile = {
  name: string;
  preferences: Preferences;
};

export function mergePreferences(
  profile: PreferenceProfile,
  updates: Partial<Preferences>,
): PreferenceProfile {
  return {
    ...profile,
    preferences: { ...profile.preferences, ...updates },
  };
}
