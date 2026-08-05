import { expect, test } from "vitest";
import { buildContact } from "../../src/05_object/playground/03_buildContact.js";

test("buildContact should put the email in the contact property", () => {
  expect(buildContact("Mina", "mina@example.com")).toHaveProperty("contact.email", "mina@example.com");
});
test("buildContact should include Taro's email", () => {
  expect(buildContact("Taro", "taro@example.com")).toHaveProperty("contact.email", "taro@example.com");
});
test("buildContact should mark a new contact as unverified", () => {
  expect(buildContact("Ada", "ada@example.com")).toHaveProperty("contact.verified", false);
});
test("buildContact should expose the contact object", () => {
  expect(buildContact("Mina", "mina@example.com")).toHaveProperty("contact");
});
test("buildContact should keep the supplied name", () => {
  expect(buildContact("Vitest", "hello@vitest.dev")).toHaveProperty("name", "Vitest");
});
