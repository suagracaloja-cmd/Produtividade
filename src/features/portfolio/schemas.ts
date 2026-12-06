import { z } from 'zod';
import { httpUrl } from '@/features/exams/schemas';

export const projectSchema = z.object({
  title: z.string().trim().min(3, 'Dê um nome ao projeto (mín. 3 letras)').max(120),
  description: z.string().trim().max(1000).optional().transform((v) => v || undefined),
  repository_url: z.string().trim().optional().transform((v) => v || undefined).pipe(httpUrl.optional()),
  technologies: z.string().trim().max(200).optional().transform((v) => parseTechnologies(v ?? '')),
  status: z.enum(['planned', 'in_progress', 'completed']),
});
export type ProjectInput = z.input<typeof projectSchema>;

/** "React, Node ; SQL" → ['React','Node','SQL'] (sem vazios nem repetidos, máx. 12). */
export function parseTechnologies(raw: string): string[] {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const part of raw.split(/[,;\n]/)) {
    const t = part.trim().slice(0, 30);
    const k = t.toLowerCase();
    if (t && !seen.has(k)) { seen.add(k); out.push(t); }
  }
  return out.slice(0, 12);
}
