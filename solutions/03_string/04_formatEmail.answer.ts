import { expect, test } from "vitest";
import { formatEmail } from "../../src/03_string/playground/04_formatEmail.js";

const emailPattern = /^[a-z]+@[a-z]+\.[a-z]+$/;

test("formatEmail should match a simple email pattern", () => {
  expect(formatEmail("alice", "example.com")).toMatch(emailPattern);
});

test("formatEmail should match the pattern for a Vitest address", () => {
  expect(formatEmail("dev", "vitest.dev")).toMatch(emailPattern);
});

test("formatEmail should match the pattern for a test address", () => {
  expect(formatEmail("qa", "mail.test")).toMatch(emailPattern);
});

test("formatEmail should match the pattern for a school address", () => {
  expect(formatEmail("mika", "school.org")).toMatch(emailPattern);
});

test("formatEmail should match the pattern for a world address", () => {
  expect(formatEmail("hello", "world.co")).toMatch(emailPattern);
});
