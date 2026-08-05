import { expect, test } from "vitest";
import { findProfile, type Profile } from "./02_findProfile.js";

const profiles: Profile[] = [
  { id: "p-1", name: "Mina" },
  { id: "p-2", name: "Taro" },
];

test("findProfile should resolve the matching profile", async () => {
  await expect(findProfile("p-1", profiles)).resolves.toEqual({ id: "p-1", name: "Mina" });
});

test.todo("findProfile should resolve Taro's profile");
test.todo("findProfile should reject when the profile is missing");
test.todo("findProfile should reject with a useful message");
test.todo("findProfile should preserve the profile id");
