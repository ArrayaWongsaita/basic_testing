import { expect, test } from "vitest";
import { multiply } from "../../src/02_number/playground/03_multiply.js";

test("multiply should return 12 when input is 4 and 3", () => {
  expect(multiply(4, 3)).toBe(12);
});

test("multiply should be less than or equal to 0 when one input is 0", () => {
  expect(multiply(0, 9)).toBeLessThanOrEqual(0);
});

test("multiply should be less than 0 when input is -2 and 3", () => {
  expect(multiply(-2, 3)).toBeLessThan(0);
});

test("multiply should be close to 3 when input is 1.5 and 2", () => {
  expect(multiply(1.5, 2)).toBeCloseTo(3);
});

test("multiply should return a value with number type", () => {
  expect(multiply(2, 3)).toBeTypeOf("number");
});
