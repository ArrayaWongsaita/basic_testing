import { expect, test } from "vitest";
import { updateProfile, type Profile } from "./02_updateProfile.js";

const profile: Profile = { name: "Mina", age: 28, role: "learner" };

// Worked example: inspect only the fields that matter to this question.
test("updateProfile should update the role", () => {
  expect(updateProfile(profile, { role: "mentor" })).toMatchObject({ role: "mentor" });
});

test.todo("updateProfile should update the name");
test.todo("updateProfile should preserve the age when only the role changes");
test.todo("updateProfile should update name and age together");
test.todo("updateProfile should preserve unrelated profile fields");
