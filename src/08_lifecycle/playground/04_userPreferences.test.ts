import { describe, expect, test } from "vitest";
import { getUserPreferences } from "./04_userPreferences.js";

describe("guest preferences", () => {
  test("should not allow saving", () => {
    expect(getUserPreferences("guest")).toMatchObject({ canSave: false });
  });

  test.todo("should keep the light theme");
});

describe("member preferences", () => {
  test.todo("should allow saving");
  test.todo("should keep the light theme");
  test.todo("should return a complete preference object");
});
