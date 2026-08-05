import { expect, test } from "vitest";
import { saveDraft, type DraftWriter } from "./04_saveDraft.js";

const writer: DraftWriter = { write: async () => undefined };

test("saveDraft should resolve true after writing", async () => {
  await expect(saveDraft("first draft", writer)).resolves.toBe(true);
});

test.todo("saveDraft should resolve after writing an empty draft");
test.todo("saveDraft should resolve after writing a longer draft");
test.todo("saveDraft should reject when the writer rejects");
test.todo("saveDraft should wait for the writer before resolving");
