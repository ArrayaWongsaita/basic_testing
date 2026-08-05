import { expect, test } from "vitest";
import { redact } from "./05_redact.js";

// ตัวอย่าง: ยืนยันว่าข้อมูลลับไม่เหลืออยู่ในผลลัพธ์
test("redact should not contain a repeated secret", () => {
  expect(redact("secret secret", "secret")).not.toContain("secret");
});

// Guided practice: เปลี่ยน test.todo เป็น test และเติม expect ให้ครบ
test.todo("redact should not contain a token value");

/*
test("redact should not contain a token value", () => {
  const result = redact("token=abc123", "abc123");

  // TODO: ตรวจว่า result ไม่มี "abc123" เหลืออยู่
  // ลองใช้ matcher: not.toContain
});
*/

// TODO: ทดสอบ redact("email=alice@example.com", "alice@example.com")
test.todo("redact should not contain an email value");

// TODO: ทดสอบ redact("id-42-id-42", "id-42") ให้แทนค่าซ้ำครบทุกจุด
test.todo("redact should not contain a repeated id");

// TODO: ทดสอบ redact("keep-this-safe", "safe")
test.todo("redact should not contain a sensitive suffix");
