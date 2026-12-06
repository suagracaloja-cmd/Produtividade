import { areaProgress, recommend } from '../recommend';
import type { DiagnosticSummary } from '@/types/db';

const s = (answered: number, correct: number) => ({ total: 5, answered, correct, estimated_level: null });
const summary = (o: Partial<DiagnosticSummary> = {}): DiagnosticSummary => ({
  english: s(0, 0), programming: s(0, 0), corporate: s(0, 0), logic: s(0, 0), communication: s(0, 0), ...o,
});
const ALL = new Set(['english-a1', 'logica-programacao', 'javascript-fundamentos', 'backend-fundamentos', 'fundamentos-administracao', 'excel-trabalho', 'raciocinio-logico', 'comunicacao-profissional', 'organizacao-foco-imagem']);

describe('recomendação do diagnóstico', () => {
  it('não recomenda áreas não respondidas', () => {
    expect(recommend(summary(), ALL)).toEqual([]);
  });
  it('desempenho baixo começa do básico; alto avança um degrau quando existe', () => {
    const r = recommend(summary({ programming: s(5, 1), corporate: s(4, 4) }), ALL);
    expect(r.find((x) => x.area === 'programming')).toMatchObject({ courseSlug: 'logica-programacao' });
    expect(r.find((x) => x.area === 'corporate')).toMatchObject({ courseSlug: 'excel-trabalho' });
  });
  it('área com um único curso sempre recomenda esse curso', () => {
    expect(recommend(summary({ english: s(5, 5) }), ALL)[0]).toMatchObject({ area: 'english', courseSlug: 'english-a1' });
  });
  it('ignora cursos que não estão publicados', () => {
    expect(recommend(summary({ english: s(3, 3) }), new Set())).toEqual([]);
  });
  it('areaProgress reporta as 5 áreas', () => {
    expect(areaProgress(summary({ logic: s(2, 1) })).find((a) => a.area === 'logic')).toMatchObject({ answered: 2, total: 5 });
    expect(areaProgress(summary())).toHaveLength(5);
  });
});
