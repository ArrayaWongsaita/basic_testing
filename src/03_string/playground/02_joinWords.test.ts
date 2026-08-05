import { expect, test } from "vitest";
import { joinWords } from "./02_joinWords.js";

// ตัวอย่าง: ตรวจว่าผลลัพธ์มีข้อความย่อยที่เราตามหา
test("joinWords should contain the second word", () => {
  expect(joinWords("Hello", "Vitest")).toContain("Vitest");
});

// Guided practice: เปลี่ยน test.todo เป็น test และเติม expect ให้ครบ
test.todo("joinWords should contain the first word");

/*
test("joinWords should contain the first word", () => {
  const result = joinWords("Basic", "Testing");

  // TODO: ตรวจว่า result มีคําว่า "Basic" อยู่ข้างใน
  // ลองใช้ matcher: toContain
});
*/

// TODO: ทดสอบ joinWords("write", "tests") ให้มีคําว่า "tests"
test.todo("joinWords should contain the second word tests");

// TODO: ทดสอบ joinWords("small", "steps") ให้มีคําว่า "small"
test.todo("joinWords should contain the first word small");

// TODO: ทดสอบ joinWords("learn", "slowly") ให้มีคําว่า "slowly"
test.todo("joinWords should contain the second word slowly");
