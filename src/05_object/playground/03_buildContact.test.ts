import { expect, test } from "vitest";
import { buildContact } from "./03_buildContact.js";

// Worked example: a property path is the smallest useful question here.
test("buildContact should put the email in the contact property", () => {
  expect(buildContact("Mina", "mina@example.com")).toHaveProperty(
    "contact.email",
    "mina@example.com",
  );
});

test.todo("buildContact should include Taro's email");
test.todo("buildContact should mark a new contact as unverified");
test.todo("buildContact should expose the contact object");
test.todo("buildContact should keep the supplied name");
