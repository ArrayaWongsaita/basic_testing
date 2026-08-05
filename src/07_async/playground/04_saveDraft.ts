export type DraftWriter = {
  write: (draft: string) => Promise<void>;
};

export async function saveDraft(draft: string, writer: DraftWriter): Promise<boolean> {
  await writer.write(draft);
  return true;
}
