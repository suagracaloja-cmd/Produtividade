import type { ContentBundle } from './validate';
import { academies } from './academies';
import type { Course } from './types';
import { logicaProgramacao } from './courses/logica-programacao';
import { fundamentosAdministracao } from './courses/fundamentos-administracao';
import { excelTrabalho } from './courses/excel-trabalho';
import { comunicacaoProfissional } from './courses/comunicacao-profissional';
import { javascriptFundamentos } from './courses/javascript-fundamentos';
import { backendFundamentos } from './courses/backend-fundamentos';

export const courses: Course[] = [logicaProgramacao, fundamentosAdministracao, excelTrabalho, comunicacaoProfissional, javascriptFundamentos, backendFundamentos];

export const bundle: ContentBundle = {
  academies,
  courses,
  diagnostic: [],
  examQuestions: [],
  practice: [],
};
