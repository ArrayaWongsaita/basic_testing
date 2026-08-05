export async function getGreeting(name: string): Promise<string> {
  return `Hello, ${name}!`;
}
