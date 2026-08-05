import { expect, test } from "vitest";
import { add } from "./01_add.js";

// ตัวอย่าง: อ่าน test นี้เพื่อดูโครงสร้างก่อนเริ่มทำโจทย์
test("add should return 5 when input is 2 and 3", () => {
  expect(add(2, 3)).toBe(5);
});

// Guided practice: เปลี่ยน test.todo เป็น test และเติม expect ในโครงด้านล่าง
// test.todo ช่วยบอกว่างานนี้ยังไม่เสร็จ จึงยังไม่ถูกนับเป็น test ที่ผ่าน
test.todo("add should be greater than or equal to 7 when input is 0 and 7");

/*
test("add should be greater than or equal to 7 when input is 0 and 7", () => {
  const result = add(0, 7);

  // TODO: ตรวจว่า result มากกว่าหรือเท่ากับ 7
  // ลองใช้ matcher: toBeGreaterThanOrEqual
});
*/

// TODO: ทดสอบ add(-2, -3)
// ผลลัพธ์ควรมีค่าน้อยกว่า 0
// ลองใช้ matcher: toBeLessThan
test.todo("add should be less than 0 when adding -2 and -3");

// TODO: ทดสอบ add(0.1, 0.2)
// ผลลัพธ์ควรมีค่าประมาณ 0.3
// ลองใช้ matcher: toBeCloseTo
test.todo("add should be close to 0.3 when input is 0.1 and 0.2");

// TODO: ตรวจสอบชนิดข้อมูลของผลลัพธ์จาก add(1, 2)
// ผลลัพธ์ควรมีชนิดข้อมูลเป็น number
// ลองใช้ matcher: toBeTypeOf
test.todo("add should return a value with number type");
