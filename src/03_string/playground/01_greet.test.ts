import { expect, test } from "vitest";
import { greet } from "./01_greet.js";

// ตัวอย่าง: อ่าน test นี้เพื่อดูการตรวจข้อความแบบตรงตัว
test("greet should return a complete greeting for Mina", () => {
  expect(greet("Mina")).toBe("Hello, Mina!");
});

// Guided practice: เปลี่ยน test.todo เป็น test และเติม expect ให้ครบ
test.todo("greet should return a complete greeting for Taro");

/*
test("greet should return a complete greeting for Taro", () => {
  const result = greet("Taro");

  // TODO: ตรวจว่า result เท่ากับ "Hello, Taro!"
  // ลองใช้ matcher: toBe
});
*/

// TODO: ทดสอบ greet("Ada") ให้ได้ข้อความ "Hello, Ada!"
test.todo("greet should return a complete greeting for Ada");

// TODO: ทดสอบ greet("Vitest") ให้ได้ข้อความ "Hello, Vitest!"
test.todo("greet should return a complete greeting for Vitest");

// TODO: ทดสอบ greet("Ploy") ให้ได้ข้อความ "Hello, Ploy!"
test.todo("greet should return a complete greeting for Ploy");
