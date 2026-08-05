import { expect, test } from "vitest";
import { repeatText } from "./03_repeatText.js";

// ตัวอย่าง: ตรวจความยาวของข้อความที่เกิดจากการทำซ้ำ
test("repeatText should have length 6 when repeating ha 3 times", () => {
  expect(repeatText("ha", 3)).toHaveLength(6);
});

// Guided practice: เปลี่ยน test.todo เป็น test และเติม expect ให้ครบ
test.todo("repeatText should have length 5 when repeating x 5 times");

/*
test("repeatText should have length 5 when repeating x 5 times", () => {
  const result = repeatText("x", 5);

  // TODO: ตรวจว่า result มีความยาว 5 ตัวอักษร
  // ลองใช้ matcher: toHaveLength
});
*/

// TODO: ทดสอบ repeatText("go", 0) ว่าความยาวเป็น 0
test.todo("repeatText should have length 0 when repeating go 0 times");

// TODO: ทดสอบ repeatText("ab", 4) ว่าความยาวเป็น 8
test.todo("repeatText should have length 8 when repeating ab 4 times");

// TODO: ทดสอบ repeatText("V", 7) ว่าความยาวเป็น 7
test.todo("repeatText should have length 7 when repeating V 7 times");
