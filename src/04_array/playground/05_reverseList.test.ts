import { expect, test } from "vitest";
import { reverseList } from "./05_reverseList.js";

// ตัวอย่าง: ตรวจทั้งสมาชิกและลำดับของรายการที่กลับด้าน
test("reverseList should return the items in reverse order", () => {
  expect(reverseList(["first", "second", "third"])).toEqual(["third", "second", "first"]);
});

// Guided practice: เปลี่ยน test.todo เป็น test และเติม expect ให้ครบ
test.todo("reverseList should return two items in reverse order");

/*
test("reverseList should return two items in reverse order", () => {
  const result = reverseList(["one", "two"]);

  // TODO: ตรวจว่า result ตรงกับ ["two", "one"] ตามลำดับ
  // ลองใช้ matcher: toEqual
});
*/

// TODO: ทดสอบรายการว่าง
test.todo("reverseList should return an empty list for an empty list");

// TODO: ทดสอบรายการที่มีสมาชิกเดียว
test.todo("reverseList should keep a one-item list unchanged");

// TODO: ทดสอบ reverseList(["learn", "test", "repeat"])
test.todo("reverseList should reverse learn test repeat");
