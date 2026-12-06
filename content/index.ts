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
import { polN2Ideologias } from './courses/pol-n2-ideologias';
import { polN3Historia } from './courses/pol-n3-historia';
import { polN4SistemaBrasileiro } from './courses/pol-n4-sistema-brasileiro';
import { polN5EconomiaEstado } from './courses/pol-n5-economia-estado';
import { polN6RelacoesInternacionais } from './courses/pol-n6-relacoes-internacionais';
import { polN7AnalisePolitica } from './courses/pol-n7-analise-politica';
import { polN8Avancado } from './courses/pol-n8-avancado';
import { economiaFundamentos } from './courses/economia-fundamentos';
import { raciocinioLogico } from './courses/raciocinio-logico';
import { organizacaoFocoImagem } from './courses/organizacao-foco-imagem';
import { diagnostic } from './diagnostic';
import { examQuestions } from './exam-questions';
import { examQuestionsExtra } from './exam-questions-extra';
import { practice } from './practice';
import { balanceBundle } from './answer-balance';

/** Cursos como escritos (a posição do gabarito de múltipla escolha ainda é a da autoria; veja `answer-balance.ts`). */
export const rawCourses: Course[] = [logicaProgramacao, fundamentosAdministracao, excelTrabalho, comunicacaoProfissional, javascriptFundamentos, backendFundamentos, englishA1, cienciaPoliticaFundamentos, polN2Ideologias, polN3Historia, polN4SistemaBrasileiro, polN5EconomiaEstado, polN6RelacoesInternacionais, polN7AnalisePolitica, polN8Avancado, economiaFundamentos, raciocinioLogico, organizacaoFocoImagem];

export const rawBundle: ContentBundle = {
  academies,
  courses: rawCourses,
  diagnostic,
  examQuestions: [...examQuestions, ...examQuestionsExtra],
  practice,
};

/** Pacote final (o que vira seed): gabaritos de múltipla escolha equilibrados de forma determinística. */
export const bundle: ContentBundle = balanceBundle(rawBundle);
export const courses: Course[] = bundle.courses;
