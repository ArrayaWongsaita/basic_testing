import { describe, expect, test } from "vitest";
import { getUserPreferences } from "../../src/08_lifecycle/playground/04_userPreferences.js";

describe("guest preferences", () => {
  test("should not allow saving", () => expect(getUserPreferences("guest")).toMatchObject({ canSave: false }));
  test("should keep the light theme", () => expect(getUserPreferences("guest")).toMatchObject({ theme: "light" }));
});
describe("member preferences", () => {
  test("should allow saving", () => expect(getUserPreferences("member")).toMatchObject({ canSave: true }));
  test("should keep the light theme", () => expect(getUserPreferences("member")).toMatchObject({ theme: "light" }));
  test("should return a complete preference object", () => expect(getUserPreferences("member")).toEqual({ canSave: true, theme: "light" }));
});
