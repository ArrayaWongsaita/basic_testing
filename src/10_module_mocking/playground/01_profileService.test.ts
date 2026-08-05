import { afterEach, expect, test, vi } from "vitest";
import { getProfile } from "./01_profileRepository.js";
import { profileLabel } from "./01_profileService.js";

vi.mock("./01_profileRepository.js", () => ({ getProfile: vi.fn() }));
afterEach(() => vi.clearAllMocks());

test("profileLabel should use the mocked repository profile", () => {
  vi.mocked(getProfile).mockReturnValue({ id: "p-1", name: "Mina" });
  expect(profileLabel("p-1")).toBe("Mina (p-1)");
});

test.todo("profileLabel should pass the id to the repository");
test.todo("profileLabel should use a mocked Taro profile");
test.todo("profileLabel should not use the real repository value");
test.todo("profileLabel should preserve the profile id");
