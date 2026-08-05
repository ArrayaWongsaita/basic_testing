import { expect, test } from "vitest";
import { makeList } from "./01_makeList.js";

// ตัวอย่าง: ตรวจว่ารายการทั้งชุดตรงกับค่าที่คาดไว้
test("makeList should return the first and second items", () => {
  expect(makeList("red", "blue")).toEqual(["red", "blue"]);
});

// Guided practice: เปลี่ยน test.todo เป็น test และเติม expect ให้ครบ
test.todo("makeList should preserve the order of Basic and Vitest");

/*
test("makeList should preserve the order of Basic and Vitest", () => {
  const result = makeList("Basic", "Vitest");

  // TODO: ตรวจว่ารายการตรงกับ ["Basic", "Vitest"] ทั้งชุดและตามลำดับ
  // ลองใช้ matcher: toEqual
});
*/

// TODO: ทดสอบ makeList("write", "tests") ให้ได้รายการตามลำดับ
test.todo("makeList should return write and tests in order");

// TODO: ทดสอบ makeList("small", "steps") ให้ได้รายการตามลำดับ
test.todo("makeList should return small and steps in order");

// TODO: ทดสอบ makeList("learn", "slowly") ให้ได้รายการตามลำดับ
test.todo("makeList should return learn and slowly in order");
