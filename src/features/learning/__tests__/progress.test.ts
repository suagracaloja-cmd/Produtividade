import { computeCourseProgress, coursesInProgress, orderedLessons, planningCandidates } from '../progress';
import type { Catalog } from '@/services/learning';

const catalog: Catalog = {
  academies: [{ id: 'a1', slug: 'backend', name: 'Backend', description: '', category: 'career', icon: null, display_order: 1 }],
  courses: [
    { id: 'c1', academy_id: 'a1', slug: 'c1', title: 'Curso 1', description: '', syllabus: null, objectives: [], difficulty: 'beginner', level_code: null, estimated_minutes: 60, display_order: 1 },
    { id: 'c2', academy_id: 'a1', slug: 'c2', title: 'Curso 2', description: '', syllabus: null, objectives: [], difficulty: 'beginner', level_code: null, estimated_minutes: 20, display_order: 2 },
  ],
  units: [
    { id: 'u2', course_id: 'c1', title: 'U2', description: null, display_order: 2 },
    { id: 'u1', course_id: 'c1', title: 'U1', description: null, display_order: 1 },
  ],
  modules: [
    { id: 'm2', course_id: 'c1', unit_id: 'u2', title: 'M2', description: null, display_order: 1 },
    { id: 'm1', course_id: 'c1', unit_id: 'u1', title: 'M1', description: null, display_order: 1 },
    { id: 'm3', course_id: 'c2', unit_id: null, title: 'M3', description: null, display_order: 1 },
  ],
  lessons: [
    { id: 'l3', module_id: 'm2', slug: 'l3', title: 'L3', estimated_minutes: 20, display_order: 1 },
    { id: 'l2', module_id: 'm1', slug: 'l2', title: 'L2', estimated_minutes: 20, display_order: 2 },
    { id: 'l1', module_id: 'm1', slug: 'l1', title: 'L1', estimated_minutes: 20, display_order: 1 },
    { id: 'l4', module_id: 'm3', slug: 'l4', title: 'L4', estimated_minutes: 20, display_order: 1 },
  ],
};

describe('progress', () => {
  it('ordena aulas por unidade, módulo e aula', () => {
    expect(orderedLessons(catalog, 'c1').map((l) => l.id)).toEqual(['l1', 'l2', 'l3']);
  });
  it('calcula porcentagem e próxima aula somente com aulas concluídas', () => {
    const p = computeCourseProgress(catalog, catalog.courses[0]!, [
      { lesson_id: 'l1', status: 'completed', completed_at: 'x' },
      { lesson_id: 'l2', status: 'in_progress', completed_at: null },
    ]);
    expect(p).toMatchObject({ lessonsTotal: 3, lessonsDone: 1, percent: 33, minutesLeft: 40, started: true });
    expect(p.nextLesson?.id).toBe('l2');
  });
  it('curso sem aulas concluídas tem 0% (abrir não conta)', () => {
    const p = computeCourseProgress(catalog, catalog.courses[1]!, [{ lesson_id: 'l4', status: 'in_progress', completed_at: null }]);
    expect(p.percent).toBe(0);
    expect(p.started).toBe(true);
  });
  it('só lista cursos ativos e não concluídos', () => {
    const enr = [
      { id: 'e1', course_id: 'c1', status: 'active' as const, enrolled_at: 'x' },
      { id: 'e2', course_id: 'c2', status: 'active' as const, enrolled_at: 'x' },
    ];
    const prog = [{ lesson_id: 'l4', status: 'completed' as const, completed_at: 'x' }];
    expect(coursesInProgress(catalog, enr, prog).map((p) => p.course.id)).toEqual(['c1']);
  });
  it('gera candidatas do planejador com categoria da academia', () => {
    const enr = [{ id: 'e1', course_id: 'c1', status: 'active' as const, enrolled_at: 'x' }];
    const c = planningCandidates(catalog, enr, [], 2);
    expect(c.map((x) => x.lessonId)).toEqual(['l1', 'l2']);
    expect(c[0]!.category).toBe('backend');
  });
});
