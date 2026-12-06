# OLVE — Revisão de conteúdo (2026-12-06)

Escopo: 8 níveis de Ciência Política (51 aulas, 8 avaliações), 91 questões autorais de concurso, e os gabaritos de todo o conteúdo de múltipla escolha.
**Esta revisão foi feita por Claude (leitura integral dos trechos factuais + varreduras automáticas). Ela NÃO substitui revisão por especialista humano** — veja “Precisa de revisão humana”.

## O que foi verificado e como

| Verificação | Como | Resultado |
|---|---|---|
| Datas, números, instituições e artigos da CF/88 citados nas aulas (N1–N8) | leitura de todas as frases com dados numéricos, conferidas com o que está estabelecido na Constituição/leis citadas | 1 erro de atribuição (abaixo); demais conferem |
| Referências bibliográficas (151 únicas) | leitura item a item (autor, título, ano, editora, host/URL) | 3 corrigidas (abaixo). **URLs não foram abertas** (a rede do ambiente não alcança esses hosts) |
| Pluralismo e não direcionamento partidário | varredura de nomes de líderes vivos, rótulos pejorativos, linguagem avaliativa; presença de seções de crítica/debate por aula; testes já existentes (sem siglas de partidos, sem pedido de voto) | Nenhum líder vivo citado nominalmente além de fatos históricos (impeachments de 1992/2016, com nota de que a avaliação política é debatida); nenhuma linguagem pejorativa |
| Gabaritos das 91 questões de concurso (aritmética, lógica, dispositivos legais, ortografia) | conferência individual | Todos corretos; 2 enunciados reescritos por ambiguidade |
| Viés de posição dos gabaritos | contagem por letra | **Falha real, corrigida** (abaixo) |
| Perguntas repetidas entre aulas e avaliação | similaridade de texto + mesma resposta | 14 repetições na avaliação substituídas (política) + 2 em Economia |

## Correções feitas

1. **Viés de posição nos gabaritos** — a alternativa “b” era a correta em 64 % dos exercícios de aula, 51 % das avaliações, 70 % do diagnóstico e 65 % das questões de concurso (só 1 de 91 questões de concurso tinha “d”). Quem sempre marcasse “b” acertaria muito acima do acaso. Agora `content/answer-balance.ts` reposiciona a alternativa correta de forma **determinística**, deixando cada posição entre 20 % e 30 % em todos os conjuntos. Questões cujas alternativas têm ordem natural (valores numéricos) ficam fixas. Testes: `content/__tests__/answer-balance.test.ts`.
2. **Atribuição incorreta** (N3, “Século XX”): o texto dizia que Hannah Arendt chamou a Itália fascista de totalitária. Arendt aplicou o conceito a nazismo e stalinismo e tratava a Itália de Mussolini como ditadura de partido único; o texto agora registra a divergência entre autores.
3. **Terminologia em disputa** (N3, “Brasil”): 1964 passa a registrar que a historiografia acadêmica usa majoritariamente “golpe” (ou “golpe civil-militar”) e que apoiadores usaram/usam “revolução”, sem tomar partido além de informar o estado do debate. (O texto sobre 2016 já registrava que a avaliação política segue em debate.)
4. **Referências**: obra coletiva genérica sem título verificável (“Arantes, Kerche et al. — Estudos sobre o Ministério Público e o Judiciário no Brasil”) trocada por *Judiciário e Política no Brasil* (Arantes, 1997); *Economia dos Pobres (Zahar)* trocada pelo título original, com editora e ano; título do artigo de Wineburg & McGrew completado.
5. **Questões de concurso**: `da-acumulacao-cargos` (enunciado com “EXCETO” confuso → pergunta direta sobre o art. 37, XVI) e `rl-silogismo` (premissas passam a ser explícitas e deixam de afirmar algo juridicamente impreciso).
6. **Avaliações**: 16 perguntas que repetiam a de uma aula (mesmo texto e mesma resposta) foram trocadas por perguntas sobre o mesmo conteúdo, apoiadas no texto da aula. Teste novo: `content/__tests__/assessment-quality.test.ts`.

## Limitações conhecidas

* **Profundidade**: as aulas têm de 280 a 590 palavras (formato de microaula para celular). Servem de introdução e roteiro de estudo com referências, **não** substituem os livros citados.
* **Normas mudam**: números e artigos refletem a redação conhecida na data da revisão (ex.: composição do STF, regras fiscais, EC 132/2023). As aulas pedem que a pessoa confira a fonte oficial para dados atuais (Gini, inflação, etc.).
* **Referências sem URL (142 de 151)** são obras impressas, citadas de memória do revisor: confira edição/editora antes de usar em material oficial.
* **Questões de concurso são autorais**: seguem o estilo de múltipla escolha, mas não reproduzem prova de banca nem refletem o estilo de uma banca específica. Não substituem a jurisprudência/legislação atual.
* **Respostas abertas** são autoavaliadas com rubrica; nunca contam como acerto automático.

## Precisa de revisão humana (especialista)

1. Cientista político ou historiador: lições N3 (Brasil), N6 (política externa) e N8 (teorias), onde há mais interpretação.
2. Jurista (direito constitucional/administrativo): banco de questões `dc-*` e `da-*` e os artigos citados em N4/N8.
3. Professor de português e de matemática: bancos `pt-*`, `mat-*`, `rl-*`.
4. Conferência das referências e dos links em catálogo (biblioteca) e no navegador.
