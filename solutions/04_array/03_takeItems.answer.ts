import { expect, test } from "vitest";
import { takeItems } from "../../src/04_array/playground/03_takeItems.js";

test("takeItems should return two items when count is 2", () => {
  expect(takeItems(["one", "two", "three"], 2)).toHaveLength(2);
});

test("takeItems should return an empty list when count is 0", () => {
  expect(takeItems(["one", "two"], 0)).toHaveLength(0);
});

test("takeItems should have length 1 when count is 1", () => {
  expect(takeItems(["one", "two", "three"], 1)).toHaveLength(1);
});

test("takeItems should have length 3 when count is greater than the list", () => {
  expect(takeItems(["one", "two", "three"], 5)).toHaveLength(3);
});

test("takeItems should have length 2 for the first two items", () => {
  expect(takeItems(["read", "write", "test"], 2)).toHaveLength(2);
});
