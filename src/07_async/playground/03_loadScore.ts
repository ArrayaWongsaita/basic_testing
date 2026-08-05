export type ScoreClient = {
  getScore: (id: string) => Promise<number>;
};

export async function loadScore(id: string, client: ScoreClient): Promise<number> {
  return client.getScore(id);
}
