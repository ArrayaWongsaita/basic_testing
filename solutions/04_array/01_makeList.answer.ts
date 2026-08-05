import { expect, test } from "vitest";
import { makeList } from "../../src/04_array/playground/01_makeList.js";

test("makeList should return the first and second items", () => {
  expect(makeList("red", "blue")).toEqual(["red", "blue"]);
});

test("makeList should preserve the order of Basic and Vitest", () => {
  expect(makeList("Basic", "Vitest")).toEqual(["Basic", "Vitest"]);
});

test("makeList should return write and tests in order", () => {
  expect(makeList("write", "tests")).toEqual(["write", "tests"]);
});

test("makeList should return small and steps in order", () => {
  expect(makeList("small", "steps")).toEqual(["small", "steps"]);
});

test("makeList should return learn and slowly in order", () => {
  expect(makeList("learn", "slowly")).toEqual(["learn", "slowly"]);
});
