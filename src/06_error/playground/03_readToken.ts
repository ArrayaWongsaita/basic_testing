export type TokenConfig = {
  token?: string;
};

export function readToken(config: TokenConfig): string {
  if (!config.token) {
    throw new Error("Token is required");
  }
  return config.token;
}
