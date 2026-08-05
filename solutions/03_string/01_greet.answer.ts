import { expect, test } from "vitest";
import { greet } from "../../src/03_string/playground/01_greet.js";

test("greet should return a complete greeting for Mina", () => {
  expect(greet("Mina")).toBe("Hello, Mina!");
});

test("greet should return a complete greeting for Taro", () => {
  expect(greet("Taro")).toBe("Hello, Taro!");
});

test("greet should return a complete greeting for Ada", () => {
  expect(greet("Ada")).toBe("Hello, Ada!");
});

test("greet should return a complete greeting for Vitest", () => {
  expect(greet("Vitest")).toBe("Hello, Vitest!");
});

test("greet should return a complete greeting for Ploy", () => {
  expect(greet("Ploy")).toBe("Hello, Ploy!");
});
