import { expect, test } from "vitest";
import { removePrivateField, type PrivateProfile } from "./05_removePrivateField.js";

const profile: PrivateProfile = { name: "Mina", role: "learner", secret: "hidden" };

// Worked example: prove that a private property is absent from the output.
test("removePrivateField should remove the secret", () => {
  expect(removePrivateField(profile)).not.toHaveProperty("secret");
});

test.todo("removePrivateField should remove a token");
test.todo("removePrivateField should keep the public name");
test.todo("removePrivateField should keep the public role");
test.todo("removePrivateField should handle a profile without a secret");
