import { expect, test } from "vitest";
import { getItem } from "../../src/06_error/playground/04_getItem.js";

test("getItem should return the item at the index", () => expect(getItem(["read", "test"], 1)).toBe("test"));
test("getItem should throw for a negative index", () => expect(() => getItem(["read"], -1)).toThrow(RangeError));
test("getItem should throw for an index past the end", () => expect(() => getItem(["read"], 1)).toThrow(RangeError));
test("getItem should include an out-of-range message", () => expect(() => getItem(["read"], 2)).toThrow("Index is out of range"));
test("getItem should work with numeric items", () => expect(getItem([10, 20], 0)).toBe(10));
