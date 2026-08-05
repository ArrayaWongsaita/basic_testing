import { expect, test } from "vitest";
import { add } from "../../src/02_number/playground/01_add.js";

test("add should return 5 when input is 2 and 3", () => {
  expect(add(2, 3)).toBe(5);
});

test("add should be greater than or equal to 7 when input is 0 and 7", () => {
  expect(add(0, 7)).toBeGreaterThanOrEqual(7);
});

test("add should be less than 0 when adding -2 and -3", () => {
  expect(add(-2, -3)).toBeLessThan(0);
});

test("add should be close to 0.3 when input is 0.1 and 0.2", () => {
  expect(add(0.1, 0.2)).toBeCloseTo(0.3);
});

test("add should return a value with number type", () => {
  expect(add(1, 2)).toBeTypeOf("number");
});
