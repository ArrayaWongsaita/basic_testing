import { expect, test } from "vitest";
import { redact } from "../../src/03_string/playground/05_redact.js";

test("redact should not contain a repeated secret", () => {
  expect(redact("secret secret", "secret")).not.toContain("secret");
});

test("redact should not contain a token value", () => {
  expect(redact("token=abc123", "abc123")).not.toContain("abc123");
});

test("redact should not contain an email value", () => {
  expect(redact("email=alice@example.com", "alice@example.com")).not.toContain("alice@example.com");
});

test("redact should not contain a repeated id", () => {
  expect(redact("id-42-id-42", "id-42")).not.toContain("id-42");
});

test("redact should not contain a sensitive suffix", () => {
  expect(redact("keep-this-safe", "safe")).not.toContain("safe");
});
