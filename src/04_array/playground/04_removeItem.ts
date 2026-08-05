export function removeItem(items: string[], item: string): string[] {
  return items.filter((currentItem) => currentItem !== item);
}
