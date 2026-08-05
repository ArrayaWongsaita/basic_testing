export function getItem<T>(items: T[], index: number): T {
  if (index < 0 || index >= items.length) {
    throw new RangeError("Index is out of range");
  }
  return items[index] as T;
}
