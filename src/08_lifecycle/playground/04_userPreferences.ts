export type UserRole = "guest" | "member";

export function getUserPreferences(role: UserRole) {
  if (role === "member") {
    return { canSave: true, theme: "light" };
  }
  return { canSave: false, theme: "light" };
}
