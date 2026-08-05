export type NameLoader = () => string;

export function readDisplayName(loadName: NameLoader): string {
  return loadName();
}
