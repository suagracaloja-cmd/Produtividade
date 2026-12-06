/** Autoavaliação por critérios (1 a 5). Não é nota oficial: serve para a pessoa enxergar onde melhorar. */
export function averageSelfScore(scores: Record<string, number>, criteriaIds: string[]): number | null {
  const values = criteriaIds.map((id) => scores[id]).filter((v): v is number => typeof v === 'number');
  if (!values.length) return null;
  return Math.round((values.reduce((a, b) => a + b, 0) / values.length) * 10) / 10;
}
export function weakestCriteria(scores: Record<string, number>, criteria: { id: string; label: string }[]): string[] {
  const rated = criteria.filter((c) => typeof scores[c.id] === 'number');
  if (!rated.length) return [];
  const min = Math.min(...rated.map((c) => scores[c.id]!));
  return min >= 4 ? [] : rated.filter((c) => scores[c.id] === min).map((c) => c.label);
}
