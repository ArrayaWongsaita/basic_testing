import { expect, test } from "vitest";
import { formatEmail } from "./04_formatEmail.js";

// รูปแบบนี้ให้มาแล้ว เพราะบทนี้เน้นการเลือก toMatch ไม่ใช่การเขียน regex
const emailPattern = /^[a-z]+@[a-z]+\.[a-z]+$/;

// ตัวอย่าง: ตรวจว่าข้อความมีรูปแบบที่ต้องการ
test("formatEmail should match a simple email pattern", () => {
  expect(formatEmail("alice", "example.com")).toMatch(emailPattern);
});

// Guided practice: เปลี่ยน test.todo เป็น test และเติม expect ให้ครบ
test.todo("formatEmail should match the pattern for a Vitest address");

/*
test("formatEmail should match the pattern for a Vitest address", () => {
  const result = formatEmail("dev", "vitest.dev");

  // TODO: ตรวจว่า result ตรงกับ emailPattern
  // ลองใช้ matcher: toMatch
});
*/

// TODO: ทดสอบ formatEmail("qa", "mail.test") ให้ตรงกับ emailPattern
test.todo("formatEmail should match the pattern for a test address");

// TODO: ทดสอบ formatEmail("mika", "school.org") ให้ตรงกับ emailPattern
test.todo("formatEmail should match the pattern for a school address");

// TODO: ทดสอบ formatEmail("hello", "world.co") ให้ตรงกับ emailPattern
test.todo("formatEmail should match the pattern for a world address");
