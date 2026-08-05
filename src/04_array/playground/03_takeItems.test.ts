import { expect, test } from "vitest";
import { takeItems } from "./03_takeItems.js";

// ตัวอย่าง: ตรวจจำนวนสมาชิกของรายการที่ตัดมา
test("takeItems should return two items when count is 2", () => {
  expect(takeItems(["one", "two", "three"], 2)).toHaveLength(2);
});

// Guided practice: เปลี่ยน test.todo เป็น test และเติม expect ให้ครบ
test.todo("takeItems should return an empty list when count is 0");

/*
test("takeItems should return an empty list when count is 0", () => {
  const result = takeItems(["one", "two"], 0);

  // TODO: ตรวจว่า result มีความยาว 0
  // ลองใช้ matcher: toHaveLength
});
*/

// TODO: ทดสอบ takeItems(["one", "two", "three"], 1)
test.todo("takeItems should have length 1 when count is 1");

// TODO: ถ้า count มากกว่าจำนวนสมาชิก ให้ตรวจว่าความยาวเท่ารายการเดิม
test.todo("takeItems should have length 3 when count is greater than the list");

// TODO: ทดสอบ takeItems(["read", "write", "test"], 2)
test.todo("takeItems should have length 2 for the first two items");
