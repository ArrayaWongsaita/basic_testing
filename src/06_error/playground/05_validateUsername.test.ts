import { expect, test } from "vitest";
import { validateUsername } from "./05_validateUsername.js";

test("validateUsername should accept a valid username", () => {
  expect(validateUsername("mika_01")).toBe(true);
});

test.todo("validateUsername should throw for an uppercase name");
test.todo("validateUsername should throw for a name that is too short");
test.todo("validateUsername should throw for spaces");
test.todo("validateUsername should mention the username rule");
