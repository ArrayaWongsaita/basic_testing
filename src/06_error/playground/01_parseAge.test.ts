import { expect, test } from "vitest";
import { parseAge } from "./01_parseAge.js";

test("parseAge should return 28 for a valid age", () => {
  expect(parseAge("28")).toBe(28);
});

test.todo("parseAge should throw for an empty value");
test.todo("parseAge should throw for a decimal value");
test.todo("parseAge should throw for an age above 120");
test.todo("parseAge should accept age zero");
