import type { ContentBundle } from './validate';
import { academies } from './academies';
import type { Course } from './types';
import { logicaProgramacao } from './courses/logica-programacao';
import { fundamentosAdministracao } from './courses/fundamentos-administracao';
import { excelTrabalho } from './courses/excel-trabalho';
import { comunicacaoProfissional } from './courses/comunicacao-profissional';
import { javascriptFundamentos } from './courses/javascript-fundamentos';
import { backendFundamentos } from './courses/backend-fundamentos';
import { englishA1 } from './courses/english-a1';
import { cienciaPoliticaFundamentos } from './courses/ciencia-politica-fundamentos';
import { economiaFundamentos } from './courses/economia-fundamentos';
import { raciocinioLogico } from './courses/raciocinio-logico';
import { organizacaoFocoImagem } from './courses/organizacao-foco-imagem';
import { diagnostic } from './diagnostic';
import { examQuestions } from './exam-questions';
import { practice } from './practice';

export const courses: Course[] = [logicaProgramacao, fundamentosAdministracao, excelTrabalho, comunicacaoProfissional, javascriptFundamentos, backendFundamentos, englishA1, cienciaPoliticaFundamentos, economiaFundamentos, raciocinioLogico, organizacaoFocoImagem];

export const bundle: ContentBundle = {
  academies,
  courses,
  diagnostic,
  examQuestions,
  practice,
};
