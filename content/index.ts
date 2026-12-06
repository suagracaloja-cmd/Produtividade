import type { ContentBundle } from './validate';
import { academies } from './academies';
import type { Course } from './types';
import { logicaProgramacao } from './courses/logica-programacao';

export const courses: Course[] = [logicaProgramacao];

export const bundle: ContentBundle = {
  academies,
  courses,
  diagnostic: [],
  examQuestions: [],
  practice: [],
};
