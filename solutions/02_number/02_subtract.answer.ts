import { expect, test } from "vitest";
import { subtract } from "../../src/02_number/playground/02_subtract.js";

test("subtract should return 5 when input is 8 and 3", () => {
  expect(subtract(8, 3)).toBe(5);
});

test("subtract should be less than or equal to -5 when input is 3 and 8", () => {
  expect(subtract(3, 8)).toBeLessThanOrEqual(-5);
});

test("subtract should be greater than 0 when input is 10 and 5", () => {
  expect(subtract(10, 5)).toBeGreaterThan(0);
});

test("subtract should return 0 when both inputs are 5", () => {
  expect(subtract(5, 5)).toBe(0);
});

test("subtract should not return 9 when input is 10 and 2", () => {
  expect(subtract(10, 2)).not.toBe(9);
});
