import { expect, test } from "vitest";
import { joinWords } from "../../src/03_string/playground/02_joinWords.js";

test("joinWords should contain the second word", () => {
  expect(joinWords("Hello", "Vitest")).toContain("Vitest");
});

test("joinWords should contain the first word", () => {
  expect(joinWords("Basic", "Testing")).toContain("Basic");
});

test("joinWords should contain the second word tests", () => {
  expect(joinWords("write", "tests")).toContain("tests");
});

test("joinWords should contain the first word small", () => {
  expect(joinWords("small", "steps")).toContain("small");
});

test("joinWords should contain the second word slowly", () => {
  expect(joinWords("learn", "slowly")).toContain("slowly");
});
