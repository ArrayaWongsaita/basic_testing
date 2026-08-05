import { expect, test } from "vitest";
import { repeatText } from "../../src/03_string/playground/03_repeatText.js";

test("repeatText should have length 6 when repeating ha 3 times", () => {
  expect(repeatText("ha", 3)).toHaveLength(6);
});

test("repeatText should have length 5 when repeating x 5 times", () => {
  expect(repeatText("x", 5)).toHaveLength(5);
});

test("repeatText should have length 0 when repeating go 0 times", () => {
  expect(repeatText("go", 0)).toHaveLength(0);
});

test("repeatText should have length 8 when repeating ab 4 times", () => {
  expect(repeatText("ab", 4)).toHaveLength(8);
});

test("repeatText should have length 7 when repeating V 7 times", () => {
  expect(repeatText("V", 7)).toHaveLength(7);
});
