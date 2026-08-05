export function redact(text: string, secret: string): string {
  return text.replaceAll(secret, "[redacted]");
}
