import { expect, test } from "vitest";
import { addItem } from "../../src/04_array/playground/02_addItem.js";

test("addItem should contain the added item", () => {
  expect(addItem(["read", "write"], "test")).toContain("test");
});

test("addItem should contain Vitest after adding it", () => {
  expect(addItem(["Basic"], "Vitest")).toContain("Vitest");
});

test("addItem should contain start when adding it to an empty list", () => {
  expect(addItem([], "start")).toContain("start");
});

test("addItem should contain steps after adding it", () => {
  expect(addItem(["small"], "steps")).toContain("steps");
});

test("addItem should contain slowly after adding it", () => {
  expect(addItem(["learn"], "slowly")).toContain("slowly");
});
