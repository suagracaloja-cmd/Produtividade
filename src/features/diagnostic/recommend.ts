import type { DiagnosticQuestion, DiagnosticSummary } from '@/types/db';

export type Area = DiagnosticQuestion['area'];
export const AREA_LABEL: Record<Area, string> = {
  english: 'Inglês', programming: 'Programação', corporate: 'Mundo corporativo', logic: 'Raciocínio lógico', communication: 'Comunicação',
};

/** Trilhas por área, do ponto de partida em diante (slugs reais dos cursos publicados). */
const TRACKS: Record<Area, string[]> = {
  english: ['english-a1'],
  programming: ['logica-programacao', 'javascript-fundamentos', 'backend-fundamentos'],
  corporate: ['fundamentos-administracao', 'excel-trabalho'],
  logic: ['raciocinio-logico', 'logica-programacao'],
  communication: ['comunicacao-profissional', 'organizacao-foco-imagem'],
};

export interface Recommendation { area: Area; courseSlug: string; reason: string }

/**
 * Recomenda por onde começar. É uma SUGESTÃO baseada em poucas perguntas: nunca rotula a pessoa e não registra
 * competência (isso só ocorre por evidência nas avaliações dos cursos).
 */
export function recommend(summary: DiagnosticSummary, available: Set<string>): Recommendation[] {
  const out: Recommendation[] = [];
  for (const area of Object.keys(TRACKS) as Area[]) {
    const s = summary[area];
    if (!s || s.answered === 0) continue;
    const track = TRACKS[area].filter((slug) => available.has(slug));
    if (!track.length) continue;
    const ratio = s.correct / s.answered;
    // quem foi bem pula o primeiro degrau quando há um segundo; senão começa do início
    const idx = ratio >= 0.75 && track.length > 1 ? 1 : 0;
    const reason = ratio >= 0.75 ? 'Você foi bem nesta área; este curso aprofunda o que vem a seguir.' : ratio >= 0.4 ? 'Você já conhece parte do assunto; este curso consolida a base.' : 'Este curso começa do básico, no seu ritmo.';
    out.push({ area, courseSlug: track[idx]!, reason });
  }
  return out;
}

export function areaProgress(summary: DiagnosticSummary): { area: Area; answered: number; total: number }[] {
  return (Object.keys(AREA_LABEL) as Area[]).map((area) => ({ area, answered: summary[area]?.answered ?? 0, total: summary[area]?.total ?? 0 }));
}
