import { expect, test } from "vitest";
import { validateUsername } from "../../src/06_error/playground/05_validateUsername.js";

test("validateUsername should accept a valid username", () => expect(validateUsername("mika_01")).toBe(true));
test("validateUsername should throw for an uppercase name", () => expect(() => validateUsername("Mika")).toThrow());
test("validateUsername should throw for a name that is too short", () => expect(() => validateUsername("ab")).toThrow());
test("validateUsername should throw for spaces", () => expect(() => validateUsername("mika one")).toThrow());
test("validateUsername should mention the username rule", () => expect(() => validateUsername("M")).toThrow("Username must be 3-12 lowercase characters"));
