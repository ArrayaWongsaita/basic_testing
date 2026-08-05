import { expect, test } from "vitest";
import { subtract } from "./02_subtract.js";

// ตัวอย่าง: อ่าน test นี้เพื่อดูโครงสร้างก่อนเริ่มทำโจทย์
test("subtract should return 5 when input is 8 and 3", () => {
  expect(subtract(8, 3)).toBe(5);
});

// Guided practice: เปลี่ยน test.todo เป็น test และเติม expect ในโครงด้านล่าง
test.todo("subtract should be less than or equal to -5 when input is 3 and 8");

/*
test("subtract should be less than or equal to -5 when input is 3 and 8", () => {
  const result = subtract(3, 8);

  // TODO: ตรวจว่า result น้อยกว่าหรือเท่ากับ -5
  // ลองใช้ matcher: toBeLessThanOrEqual
});
*/

// TODO: ทดสอบ subtract(10, 5)
// ผลลัพธ์ควรมีค่ามากกว่า 0
// ลองใช้ matcher: toBeGreaterThan
test.todo("subtract should be greater than 0 when input is 10 and 5");

// TODO: ทดสอบ subtract(5, 5)
// ผลลัพธ์ควรเท่ากับ 0
// ลองใช้ matcher: toBe
test.todo("subtract should return 0 when both inputs are 5");

// TODO: ทดสอบ subtract(10, 2)
// ผลลัพธ์ไม่ควรเท่ากับ 9
// ลองใช้ matcher: not.toBe
test.todo("subtract should not return 9 when input is 10 and 2");
