import { expect, test } from "vitest";
import { loadScore, type ScoreClient } from "./03_loadScore.js";

const client: ScoreClient = {
  getScore: async () => 87,
};

test("loadScore should resolve the score from the client", async () => {
  await expect(loadScore("p-1", client)).resolves.toBe(87);
});

test.todo("loadScore should resolve a perfect score");
test.todo("loadScore should resolve a zero score");
test.todo("loadScore should pass the profile id to the client");
test.todo("loadScore should reject when the client rejects");
