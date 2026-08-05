import { expect, test } from "vitest";
import { mergePreferences, type PreferenceProfile } from "../../src/05_object/playground/04_mergePreferences.js";

const profile: PreferenceProfile = {
  name: "Mina",
  preferences: { theme: "light", language: "th", notifications: true },
};

test("mergePreferences should update the theme", () => {
  expect(mergePreferences(profile, { theme: "dark" })).toMatchObject({ preferences: { theme: "dark" } });
});
test("mergePreferences should update the language", () => {
  expect(mergePreferences(profile, { language: "en" })).toMatchObject({ preferences: { language: "en" } });
});
test("mergePreferences should preserve notifications", () => {
  expect(mergePreferences(profile, { theme: "dark" })).toMatchObject({ preferences: { notifications: true } });
});
test("mergePreferences should update two preferences", () => {
  expect(mergePreferences(profile, { theme: "dark", language: "en" })).toMatchObject({ preferences: { theme: "dark", language: "en" } });
});
test("mergePreferences should preserve the profile name", () => {
  expect(mergePreferences(profile, { theme: "dark" })).toMatchObject({ name: "Mina" });
});
