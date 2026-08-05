import { expect, test } from "vitest";
import { reverseList } from "../../src/04_array/playground/05_reverseList.js";

test("reverseList should return the items in reverse order", () => {
  expect(reverseList(["first", "second", "third"])).toEqual(["third", "second", "first"]);
});

test("reverseList should return two items in reverse order", () => {
  expect(reverseList(["one", "two"])).toEqual(["two", "one"]);
});

test("reverseList should return an empty list for an empty list", () => {
  expect(reverseList([])).toEqual([]);
});

test("reverseList should keep a one-item list unchanged", () => {
  expect(reverseList(["same"])).toEqual(["same"]);
});

test("reverseList should reverse learn test repeat", () => {
  expect(reverseList(["learn", "test", "repeat"])).toEqual(["repeat", "test", "learn"]);
});
