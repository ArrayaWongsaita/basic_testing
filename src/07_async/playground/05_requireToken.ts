export async function requireToken(token: string | undefined): Promise<string> {
  if (!token?.trim()) {
    throw new Error("Token is required");
  }
  return token;
}
