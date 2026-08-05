import { expect, test } from "vitest";
import { removePrivateField, type PrivateProfile } from "../../src/05_object/playground/05_removePrivateField.js";

const profile: PrivateProfile = { name: "Mina", role: "learner", secret: "hidden" };

test("removePrivateField should remove the secret", () => {
  expect(removePrivateField(profile)).not.toHaveProperty("secret");
});
test("removePrivateField should remove a token", () => {
  expect(removePrivateField({ name: "Taro", role: "mentor", secret: "token" })).not.toHaveProperty("secret");
});
test("removePrivateField should keep the public name", () => {
  expect(removePrivateField(profile)).toHaveProperty("name", "Mina");
});
test("removePrivateField should keep the public role", () => {
  expect(removePrivateField(profile)).toHaveProperty("role", "learner");
});
test("removePrivateField should handle a profile without a secret", () => {
  expect(removePrivateField({ name: "Ada", role: "learner" })).toEqual({ name: "Ada", role: "learner" });
});
