import { expect, test } from "vitest";
import { requirePositive } from "../../src/06_error/playground/02_requirePositive.js";

test("requirePositive should return a positive value", () => expect(requirePositive(5)).toBe(5));
test("requirePositive should throw a RangeError for zero", () => expect(() => requirePositive(0)).toThrow(RangeError));
test("requirePositive should throw a RangeError for a negative value", () => expect(() => requirePositive(-2)).toThrow(RangeError));
test("requirePositive should include a useful error message", () => expect(() => requirePositive(0)).toThrow("Value must be positive"));
test("requirePositive should preserve a decimal positive value", () => expect(requirePositive(1.5)).toBe(1.5));
