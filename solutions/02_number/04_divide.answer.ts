import { expect, test } from "vitest";
import { divide } from "../../src/02_number/playground/04_divide.js";

test("divide should return 4 when input is 8 and 2", () => {
  expect(divide(8, 2)).toBe(4);
});

test("divide should be close to 3.333 when input is 10 and 3", () => {
  expect(divide(10, 3)).toBeCloseTo(3.333);
});

test("divide should be less than 0 when input is -10 and 2", () => {
  expect(divide(-10, 2)).toBeLessThan(0);
});

test("divide should be greater than or equal to 5 when input is 10 and 2", () => {
  expect(divide(10, 2)).toBeGreaterThanOrEqual(5);
});

test("divide should not return 6 when input is 10 and 2", () => {
  expect(divide(10, 2)).not.toBe(6);
});
