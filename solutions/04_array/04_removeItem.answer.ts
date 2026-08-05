import { expect, test } from "vitest";
import { removeItem } from "../../src/04_array/playground/04_removeItem.js";

test("removeItem should remove every matching item", () => {
  expect(removeItem(["draft", "review", "draft"], "draft")).not.toContain("draft");
});

test("removeItem should not contain write after removing it", () => {
  expect(removeItem(["read", "write"], "write")).not.toContain("write");
});

test("removeItem should not contain a missing item", () => {
  expect(removeItem(["read", "write"], "missing")).not.toContain("missing");
});

test("removeItem should not contain an item in an empty list", () => {
  expect(removeItem([], "start")).not.toContain("start");
});

test("removeItem should remove every todo item", () => {
  expect(removeItem(["todo", "review", "todo"], "todo")).not.toContain("todo");
});
