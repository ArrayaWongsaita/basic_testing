import { expect, test } from "vitest";
import { loadScore, type ScoreClient } from "../../src/07_async/playground/03_loadScore.js";

test("loadScore should resolve the score from the client", async () => expect(loadScore("p-1", { getScore: async () => 87 })).resolves.toBe(87));
test("loadScore should resolve a perfect score", async () => expect(loadScore("p-1", { getScore: async () => 100 })).resolves.toBe(100));
test("loadScore should resolve a zero score", async () => expect(loadScore("p-1", { getScore: async () => 0 })).resolves.toBe(0));
test("loadScore should pass the profile id to the client", async () => {
  let received = "";
  const client: ScoreClient = { getScore: async (id) => { received = id; return 87; } };
  await loadScore("p-9", client);
  expect(received).toBe("p-9");
});
test("loadScore should reject when the client rejects", async () => expect(loadScore("p-1", { getScore: async () => { throw new Error("offline"); } })).rejects.toThrow("offline"));
