import { expect, test } from "vitest";
import { makeProfile } from "../../src/05_object/playground/01_makeProfile.js";

test("makeProfile should return a complete profile", () => {
  expect(makeProfile("Mina", 28)).toEqual({ name: "Mina", age: 28 });
});
test("makeProfile should return Taro and age 31", () => {
  expect(makeProfile("Taro", 31)).toEqual({ name: "Taro", age: 31 });
});
test("makeProfile should return Ada and age 24", () => {
  expect(makeProfile("Ada", 24)).toEqual({ name: "Ada", age: 24 });
});
test("makeProfile should preserve a zero age value", () => {
  expect(makeProfile("Newborn", 0)).toEqual({ name: "Newborn", age: 0 });
});
test("makeProfile should return the complete object for Vitest", () => {
  expect(makeProfile("Vitest", 5)).toEqual({ name: "Vitest", age: 5 });
});
