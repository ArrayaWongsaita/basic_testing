import { afterEach, expect, test, vi } from "vitest";
import { getProfile } from "../../src/10_module_mocking/playground/01_profileRepository.js";
import { profileLabel } from "../../src/10_module_mocking/playground/01_profileService.js";

vi.mock("../../src/10_module_mocking/playground/01_profileRepository.js", () => ({ getProfile: vi.fn() }));
afterEach(() => vi.clearAllMocks());
test("profileLabel should use the mocked repository profile", () => { vi.mocked(getProfile).mockReturnValue({ id: "p-1", name: "Mina" }); expect(profileLabel("p-1")).toBe("Mina (p-1)"); });
test("profileLabel should pass the id to the repository", () => { vi.mocked(getProfile).mockReturnValue({ id: "p-1", name: "Mina" }); profileLabel("p-1"); expect(getProfile).toHaveBeenCalledWith("p-1"); });
test("profileLabel should use a mocked Taro profile", () => { vi.mocked(getProfile).mockReturnValue({ id: "p-2", name: "Taro" }); expect(profileLabel("p-2")).toBe("Taro (p-2)"); });
test("profileLabel should not use the real repository value", () => { vi.mocked(getProfile).mockReturnValue({ id: "p-3", name: "Fake" }); expect(profileLabel("p-3")).toContain("Fake"); });
test("profileLabel should preserve the profile id", () => { vi.mocked(getProfile).mockReturnValue({ id: "p-4", name: "Ada" }); expect(profileLabel("p-4")).toContain("p-4"); });
