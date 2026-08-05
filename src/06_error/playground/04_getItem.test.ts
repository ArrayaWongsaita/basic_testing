import { expect, test } from "vitest";
import { getItem } from "./04_getItem.js";

test("getItem should return the item at the index", () => {
  expect(getItem(["read", "test"], 1)).toBe("test");
});

test.todo("getItem should throw for a negative index");
test.todo("getItem should throw for an index past the end");
test.todo("getItem should include an out-of-range message");
test.todo("getItem should work with numeric items");
