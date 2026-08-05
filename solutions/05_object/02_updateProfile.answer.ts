import { expect, test } from "vitest";
import { updateProfile, type Profile } from "../../src/05_object/playground/02_updateProfile.js";

const profile: Profile = { name: "Mina", age: 28, role: "learner" };

test("updateProfile should update the role", () => {
  expect(updateProfile(profile, { role: "mentor" })).toMatchObject({ role: "mentor" });
});
test("updateProfile should update the name", () => {
  expect(updateProfile(profile, { name: "Taro" })).toMatchObject({ name: "Taro" });
});
test("updateProfile should preserve the age when only the role changes", () => {
  expect(updateProfile(profile, { role: "mentor" })).toMatchObject({ age: 28 });
});
test("updateProfile should update name and age together", () => {
  expect(updateProfile(profile, { name: "Ada", age: 24 })).toMatchObject({ name: "Ada", age: 24 });
});
test("updateProfile should preserve unrelated profile fields", () => {
  expect(updateProfile(profile, { role: "mentor" })).toMatchObject({ name: "Mina", age: 28 });
});
