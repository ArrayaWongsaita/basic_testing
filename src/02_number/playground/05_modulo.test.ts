import { expect, test } from "vitest";
import { modulo } from "./05_modulo.js";

// ตัวอย่าง: อ่าน test นี้เพื่อดูโครงสร้างก่อนเริ่มทำโจทย์
test("modulo should return 1 when input is 10 and 3", () => {
  expect(modulo(10, 3)).toBe(1);
});

// Guided practice: เปลี่ยน test.todo เป็น test และเติม expect ในโครงด้านล่าง
// บทเรียนนี้ใช้จำนวนเต็มและยังไม่ครอบคลุมการหารด้วย 0
test.todo("modulo should return 0 when input is 10 and 5");

/*
test("modulo should return 0 when input is 10 and 5", () => {
  const result = modulo(10, 5);

  // TODO: ตรวจว่า result เท่ากับ 0
  // ลองใช้ matcher: toBe
});
*/

// TODO: ทดสอบ modulo(10, 3)
// ผลลัพธ์ควรมีค่าน้อยกว่า 3
// ลองใช้ matcher: toBeLessThan
test.todo("modulo should be less than 3 when input is 10 and 3");

// TODO: ทดสอบ modulo(2, 5)
// ผลลัพธ์ควรมีค่าน้อยกว่าหรือเท่ากับ 2
// ลองใช้ matcher: toBeLessThanOrEqual
test.todo("modulo should be less than or equal to 2 when input is 2 and 5");

// TODO: ตรวจสอบชนิดข้อมูลของผลลัพธ์จาก modulo(4, 3)
// ผลลัพธ์ควรมีชนิดข้อมูลเป็น number
// ลองใช้ matcher: toBeTypeOf
test.todo("modulo should return a value with number type");
