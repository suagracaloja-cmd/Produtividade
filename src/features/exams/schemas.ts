import { z } from 'zod';

const optionalText = (max: number) => z.string().trim().max(max).optional().transform((v) => (v ? v : undefined));
const isRealDate = (s: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
  const d = new Date(`${s}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
};

export const httpUrl = z.string().trim().url('Informe um link válido (https://…)').refine((u) => /^https?:\/\//i.test(u), 'Use um link http ou https');

export const examTargetSchema = z.object({
  title: z.string().trim().min(3, 'Dê um nome ao concurso (mín. 3 letras)').max(120),
  institution: optionalText(120),
  exam_board: optionalText(80),
  notice_url: z.string().trim().optional().transform((v) => v || undefined).pipe(httpUrl.optional()),
  exam_date: z.string().trim().optional().transform((v) => v || undefined).pipe(z.string().refine(isRealDate, 'Use o formato AAAA-MM-DD, ex.: 2027-03-21').optional()),
});
export type ExamTargetInput = z.input<typeof examTargetSchema>;
export type ExamTargetValues = z.output<typeof examTargetSchema>;

export const subjectSchema = z.object({
  name: z.string().trim().min(2, 'Informe o nome da matéria').max(80),
  discipline_key: z.string().nullable().optional(),
});
