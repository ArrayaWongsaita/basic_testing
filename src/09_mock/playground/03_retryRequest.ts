export type Request = () => boolean;

export function retryRequest(request: Request, maxAttempts = 3): boolean {
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    if (request()) return true;
  }
  return false;
}
