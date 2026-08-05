import { expect, test } from "vitest";
import { findProfile, type Profile } from "../../src/07_async/playground/02_findProfile.js";

const profiles: Profile[] = [{ id: "p-1", name: "Mina" }, { id: "p-2", name: "Taro" }];

test("findProfile should resolve the matching profile", async () => expect(findProfile("p-1", profiles)).resolves.toEqual({ id: "p-1", name: "Mina" }));
test("findProfile should resolve Taro's profile", async () => expect(findProfile("p-2", profiles)).resolves.toMatchObject({ name: "Taro" }));
test("findProfile should reject when the profile is missing", async () => expect(findProfile("p-3", profiles)).rejects.toThrow());
test("findProfile should reject with a useful message", async () => expect(findProfile("p-3", profiles)).rejects.toThrow("Profile not found"));
test("findProfile should preserve the profile id", async () => expect(findProfile("p-1", profiles)).resolves.toHaveProperty("id", "p-1"));
