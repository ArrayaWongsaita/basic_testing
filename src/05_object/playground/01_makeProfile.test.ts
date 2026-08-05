import { expect, test } from "vitest";
import { makeProfile } from "./01_makeProfile.js";

// Worked example: ask whether the complete object has the expected shape.
test("makeProfile should return a complete profile", () => {
  expect(makeProfile("Mina", 28)).toEqual({ name: "Mina", age: 28 });
});

// Guided practice: activate each test and add the matcher that answers the question.
test.todo("makeProfile should return Taro and age 31");
/*
test("makeProfile should return Taro and age 31", () => {
  expect(makeProfile("Taro", 31)).toEqual({ name: "Taro", age: 31 });
});
*/

test.todo("makeProfile should return Ada and age 24");
test.todo("makeProfile should preserve a zero age value");
test.todo("makeProfile should return the complete object for Vitest");
