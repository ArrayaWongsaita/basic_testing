import { expect, test } from "vitest";
import { multiply } from "./03_multiply.js";

// ตัวอย่าง: อ่าน test นี้เพื่อดูโครงสร้างก่อนเริ่มทำโจทย์
test("multiply should return 12 when input is 4 and 3", () => {
  expect(multiply(4, 3)).toBe(12);
});

// Guided practice: เปลี่ยน test.todo เป็น test และเติม expect ในโครงด้านล่าง
test.todo("multiply should be less than or equal to 0 when one input is 0");

/*
test("multiply should be less than or equal to 0 when one input is 0", () => {
  const result = multiply(0, 9);

  // TODO: ตรวจว่า result น้อยกว่าหรือเท่ากับ 0
  // ลองใช้ matcher: toBeLessThanOrEqual
});
*/

// TODO: ทดสอบ multiply(-2, 3)
// ผลลัพธ์ควรมีค่าน้อยกว่า 0
// ลองใช้ matcher: toBeLessThan
test.todo("multiply should be less than 0 when input is -2 and 3");

// TODO: ทดสอบ multiply(1.5, 2)
// ผลลัพธ์ควรมีค่าประมาณ 3
// ลองใช้ matcher: toBeCloseTo
test.todo("multiply should be close to 3 when input is 1.5 and 2");

// TODO: ตรวจสอบชนิดข้อมูลของผลลัพธ์จาก multiply(2, 3)
// ผลลัพธ์ควรมีชนิดข้อมูลเป็น number
// ลองใช้ matcher: toBeTypeOf
test.todo("multiply should return a value with number type");
