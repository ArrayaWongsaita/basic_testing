import { expect, test } from "vitest";
import { removeItem } from "./04_removeItem.js";

// ตัวอย่าง: ตรวจว่าสมาชิกที่ต้องลบไม่เหลืออยู่ในรายการ
test("removeItem should remove every matching item", () => {
  expect(removeItem(["draft", "review", "draft"], "draft")).not.toContain("draft");
});

// Guided practice: เปลี่ยน test.todo เป็น test และเติม expect ให้ครบ
test.todo("removeItem should not contain write after removing it");

/*
test("removeItem should not contain write after removing it", () => {
  const result = removeItem(["read", "write"], "write");

  // TODO: ตรวจว่า result ไม่มีสมาชิก "write"
  // ลองใช้ matcher: not.toContain
});
*/

// TODO: ทดสอบการลบสมาชิกที่ไม่มีอยู่ในรายการ
test.todo("removeItem should not contain a missing item");

// TODO: ทดสอบการลบสมาชิกจากรายการว่าง
test.todo("removeItem should not contain an item in an empty list");

// TODO: ทดสอบว่า removeItem ลบ todo ที่ซ้ำกันทั้งหมด
test.todo("removeItem should remove every todo item");
