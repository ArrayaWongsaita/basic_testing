import { expect, test } from "vitest";
import { parseAge } from "../../src/06_error/playground/01_parseAge.js";

test("parseAge should return 28 for a valid age", () => expect(parseAge("28")).toBe(28));
test("parseAge should throw for an empty value", () => expect(() => parseAge("")).toThrow());
test("parseAge should throw for a decimal value", () => expect(() => parseAge("28.5")).toThrow());
test("parseAge should throw for an age above 120", () => expect(() => parseAge("121")).toThrow());
test("parseAge should accept age zero", () => expect(parseAge("0")).toBe(0));
