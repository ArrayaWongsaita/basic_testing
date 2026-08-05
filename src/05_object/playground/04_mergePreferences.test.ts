import { expect, test } from "vitest";
import { mergePreferences, type PreferenceProfile } from "./04_mergePreferences.js";

const profile: PreferenceProfile = {
  name: "Mina",
  preferences: { theme: "light", language: "th", notifications: true },
};

// Worked example: match only the nested preference that changed.
test("mergePreferences should update the theme", () => {
  expect(mergePreferences(profile, { theme: "dark" })).toMatchObject({
    preferences: { theme: "dark" },
  });
});

test.todo("mergePreferences should update the language");
test.todo("mergePreferences should preserve notifications");
test.todo("mergePreferences should update two preferences");
test.todo("mergePreferences should preserve the profile name");
