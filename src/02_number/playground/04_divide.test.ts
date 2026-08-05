import { expect, test } from "vitest";
import { divide } from "./04_divide.js";

// ตัวอย่าง: อ่าน test นี้เพื่อดูโครงสร้างก่อนเริ่มทำโจทย์
test("divide should return 4 when input is 8 and 2", () => {
  expect(divide(8, 2)).toBe(4);
});

// Guided practice: เปลี่ยน test.todo เป็น test และเติม expect ในโครงด้านล่าง
// หมายเหตุ: บทเรียนนี้ยังไม่ครอบคลุมการหารด้วย 0
test.todo("divide should be close to 3.333 when input is 10 and 3");

/*
test("divide should be close to 3.333 when input is 10 and 3", () => {
  const result = divide(10, 3);

  // TODO: ตรวจว่า result มีค่าประมาณ 3.333
  // ลองใช้ matcher: toBeCloseTo
});
*/

// TODO: ทดสอบ divide(-10, 2)
// ผลลัพธ์ควรมีค่าน้อยกว่า 0
// ลองใช้ matcher: toBeLessThan
test.todo("divide should be less than 0 when input is -10 and 2");

// TODO: ทดสอบ divide(10, 2)
// ผลลัพธ์ควรมีค่ามากกว่าหรือเท่ากับ 5
// ลองใช้ matcher: toBeGreaterThanOrEqual
test.todo("divide should be greater than or equal to 5 when input is 10 and 2");

// TODO: ทดสอบ divide(10, 2)
// ผลลัพธ์ไม่ควรเท่ากับ 6
// ลองใช้ matcher: not.toBe
test.todo("divide should not return 6 when input is 10 and 2");
