import { expect, test } from "vitest";
import { requirePositive } from "./02_requirePositive.js";

test("requirePositive should return a positive value", () => {
  expect(requirePositive(5)).toBe(5);
});

test.todo("requirePositive should throw a RangeError for zero");
test.todo("requirePositive should throw a RangeError for a negative value");
test.todo("requirePositive should include a useful error message");
test.todo("requirePositive should preserve a decimal positive value");
