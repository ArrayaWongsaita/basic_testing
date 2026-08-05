import { expect, test } from "vitest";
import { addItem } from "./02_addItem.js";

// ตัวอย่าง: ตรวจว่ารายการใหม่มีสมาชิกที่เพิ่งเพิ่ม
test("addItem should contain the added item", () => {
  expect(addItem(["read", "write"], "test")).toContain("test");
});

// Guided practice: เปลี่ยน test.todo เป็น test และเติม expect ให้ครบ
test.todo("addItem should contain Vitest after adding it");

/*
test("addItem should contain Vitest after adding it", () => {
  const result = addItem(["Basic"], "Vitest");

  // TODO: ตรวจว่า result มีสมาชิก "Vitest" อยู่ข้างใน
  // ลองใช้ matcher: toContain
});
*/

// TODO: ทดสอบการเพิ่มสมาชิกลงในรายการว่าง
test.todo("addItem should contain start when adding it to an empty list");

// TODO: ทดสอบ addItem(["small"], "steps")
test.todo("addItem should contain steps after adding it");

// TODO: ทดสอบ addItem(["learn"], "slowly")
test.todo("addItem should contain slowly after adding it");
