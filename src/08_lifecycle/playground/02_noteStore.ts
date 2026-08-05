const notes = new Set<string>();

export function addNote(note: string): void {
  notes.add(note);
}

export function getNotes(): string[] {
  return [...notes];
}

export function clearNotes(): void {
  notes.clear();
}
