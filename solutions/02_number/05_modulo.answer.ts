import { expect, test } from "vitest";
import { modulo } from "../../src/02_number/playground/05_modulo.js";

test("modulo should return 1 when input is 10 and 3", () => {
  expect(modulo(10, 3)).toBe(1);
});

test("modulo should return 0 when input is 10 and 5", () => {
  expect(modulo(10, 5)).toBe(0);
});

test("modulo should be less than 3 when input is 10 and 3", () => {
  expect(modulo(10, 3)).toBeLessThan(3);
});

test("modulo should be less than or equal to 2 when input is 2 and 5", () => {
  expect(modulo(2, 5)).toBeLessThanOrEqual(2);
});

test("modulo should return a value with number type", () => {
  expect(modulo(4, 3)).toBeTypeOf("number");
});
