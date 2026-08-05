export function buildContact(name: string, email: string) {
  return {
    name,
    contact: {
      email,
      verified: false,
    },
  };
}
