import { expect, test } from "vitest";
import { saveDraft, type DraftWriter } from "../../src/07_async/playground/04_saveDraft.js";

test("saveDraft should resolve true after writing", async () => expect(saveDraft("first draft", { write: async () => undefined })).resolves.toBe(true));
test("saveDraft should resolve after writing an empty draft", async () => expect(saveDraft("", { write: async () => undefined })).resolves.toBe(true));
test("saveDraft should resolve after writing a longer draft", async () => expect(saveDraft("a longer draft", { write: async () => undefined })).resolves.toBe(true));
test("saveDraft should reject when the writer rejects", async () => expect(saveDraft("draft", { write: async () => { throw new Error("write failed"); } })).rejects.toThrow("write failed"));
test("saveDraft should wait for the writer before resolving", async () => {
  let written = false;
  const writer: DraftWriter = { write: async () => { written = true; } };
  await expect(saveDraft("draft", writer)).resolves.toBe(true);
  expect(written).toBe(true);
});
