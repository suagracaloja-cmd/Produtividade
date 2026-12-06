# OLVE — Evolve News (jornal)

Regra de ouro: **só aparece notícia realmente coletada de uma fonte**, com data real e link para o original. Sem coleta, a tela
mostra estado vazio e o horário/erro da última tentativa — nunca conteúdo inventado, antigo apresentado como atual ou "exemplos".

## Pipeline (`supabase/functions/news-refresh` + `_shared/news`)

1. Agendador (`pg_cron` + `pg_net`, ver `SETUP.md`) chama a função com `x-cron-secret`.
2. Seleciona fontes **vencidas** (`min_interval_minutes`, com *backoff* exponencial após falhas: intervalo × 2^falhas, máx. 24 h).
3. Busca o feed (`_shared/news/fetch.ts`): https, prazo total de 12 s, ≤ 2 MB, *User-Agent* identificado; hosts privados/locais bloqueados (SSRF) **a cada
   redirecionamento** (até 3 saltos, revalidados um a um — antes só a URL inicial era validada); decodifica pelo charset do cabeçalho ou do prólogo XML (feeds em ISO-8859-1).
4. Interpreta RSS 2.0 / Atom / RDF; remove HTML; só aceita links `http(s)`; URL canônica sem parâmetros de rastreamento.
5. Data: somente a **data publicada real** do feed. Item sem data válida, no futuro (> 1 h) ou com mais de 30 dias é descartado (`bad_date`/`too_old`).
6. Deduplicação por `original_url` e `content_hash` (SHA-256). Resumos exibidos = trecho do próprio feed.
7. Sucesso (pelo menos 1 item aproveitável): `last_success_at`, `verification_status='ok'`, falhas zeradas. **Falha** (`last_error`, `failures+1`, backoff): erro de rede/HTTP,
   HTML no lugar do feed, **feed vazio**, **feed desatualizado** (só itens com mais de 30 dias — o erro registra a data real do item mais recente, ex.: "Feed desatualizado:
   item mais recente de 2024-08-09") ou sem itens utilizáveis. **Notícias antigas são preservadas** em qualquer falha; após 12 falhas seguidas a fonte é desativada (reativável:
   `update news_sources set is_active = true, consecutive_failures = 0 where slug = '…'`).

### Deduplicação, cache e frequência

| Aspecto | Como funciona | Onde é testado |
|---|---|---|
| Duplicata no mesmo feed | descartada por URL canônica | `refresh.test.ts` |
| Mesma matéria em duas fontes (G1 geral × política, Agência Brasil geral × editoria) | mesma URL canônica (sem `utm_*`, `fbclid`, fragmento…) → `UNIQUE(original_url)`; só a primeira entra; corrida entre execuções é absorvida por `upsert … ignoreDuplicates` | `refresh.test.ts` (“a mesma matéria em duas fontes”) |
| Mesma matéria na capa e na editoria (G1 geral × G1 Política…) | mesma linha, mas com a categoria **mais específica**: fontes específicas são coletadas antes das gerais e, se a geral já tinha gravado, `promoteCategory` troca `geral`/`brasil` pela editoria (nunca rebaixa nem sobrescreve uma editoria já definida). O relatório de cada fonte traz `recategorized` | `refresh.test.ts` (“categoria da matéria que sai na capa e na editoria”) |
| Mesma matéria com URLs realmente diferentes | **não** é unificada (publicadores diferentes são tratados como textos diferentes; `content_hash` existe para auditoria, sem unicidade entre fontes) | — |
| Cache | as notícias coletadas ficam no banco; o app lê do banco (TanStack Query) e nunca da internet; resumos de IA são gravados uma vez por artigo (`news_summaries.article_id` único) | `gateway.test.ts` |
| Frequência | `min_interval_minutes` por fonte (60–180; mínimo do banco 15) e agendador a cada 15 min; falhas dobram o intervalo (máx. 24 h) | `normalize-schedule.test.ts`, `refresh.test.ts` |
| Sem GET condicional | não usamos ETag/If-Modified-Since: com ≥ 60 min entre coletas e feeds ≤ 2 MB o custo é baixo; é uma otimização possível | — |

## O que o app mostra

Aviso de "última coleta"/falhas por fonte (`get_news_status`), categorias, busca por título, favoritos, histórico, assuntos de interesse e
selo "Publicada em …" para itens com mais de 7 dias. A opção "Analisar com IA" só gera conteúdo a partir do **texto recuperado** (≥ 80 caracteres)
e rotula o resultado como feito por IA; sem provedor, o app explica e segue normal.

## Fontes

`news_sources` (seed) traz **14 fontes** — Agência Brasil (EBC; reprodução com crédito) em 6 editorias, BBC News Brasil, G1 em 6 editorias e Agência Câmara.
Respeite os termos de cada veículo: o app exibe título, resumo do feed e link para o original — nunca republica a matéria.
Reuters/AP (sem RSS oficial gratuito) e Valor Econômico (conteúdo pago) não foram incluídos.

### Verificação externa de 2026-12-06 (feita fora do app, sem o nosso parser)

As URLs foram baixadas por uma ferramenta de leitura de páginas (TinyFish `fetch_content`) e conferidas quanto a: responde, é RSS válido, tem itens e
a data do item mais recente. **Essa ferramenta devolve uma versão normalizada em HTML do XML**, então ela comprova disponibilidade e atualidade, mas
**não** comprova que o nosso parser lê os feeds em bytes originais (ao rodar o parser sobre essa versão, ele rejeitou tudo por `no_url`/`no_title`, o
que é consequência da normalização — `<link>` vira elemento vazio em HTML — e não um defeito provado do parser).

| Fonte (slug) | Itens | Item mais recente | Observação |
|---|---|---|---|
| agencia-brasil-ultimas / -politica / -economia / -educacao | 10 cada | 2026-12-06 | ok |
| agencia-brasil-internacional | 10 | 2026-12-04 | ok |
| agencia-brasil-saude | 10 | 2026-12-05 | **substitui `g1-ciencia`** (ver abaixo) |
| bbc-brasil | 31 | 2026-12-06 (30 nos últimos 30 dias) | ok |
| g1-geral / -politica / -economia / -mundo / -tecnologia / -educacao | 100 cada | 2026-12-06 | ok |
| camara-noticias | 20 | 2026-12-04 | ok |

**URL corrigida:** o feed `https://g1.globo.com/rss/g1/ciencia-e-saude/` responde, mas está **abandonado** — o item mais recente é de **2024-08-09** (0 itens nos
últimos 30 dias), então o pipeline descartaria tudo como `too_old`. Foi removido e substituído por `https://agenciabrasil.ebc.com.br/rss/saude/feed.xml`
(`agencia-brasil-saude`, categoria `ciencia`). Esse erro de atualidade só apareceu ao conferir as datas item a item.

### Teste do parser real contra os feeds reais (2026-12-06, 19:45 UTC)

`npm run news:verify` rodou com **bytes originais** dos 14 feeds, usando o mesmo `fetchFeedText`/`parseFeed`/`normalizeItem` da Edge Function: **14/14 fontes com itens aceitos**.

| Fonte (slug) | Itens | Aceitos | Rejeitados | Item mais recente (UTC) |
|---|---|---|---|---|
| agencia-brasil-ultimas | 10 | 10 | – | 2026-12-06 18:24 |
| agencia-brasil-politica | 10 | 10 | – | 2026-12-06 18:24 |
| agencia-brasil-economia | 10 | 10 | – | 2026-12-06 12:41 |
| agencia-brasil-internacional | 10 | 10 | – | 2026-12-06 19:39 |
| agencia-brasil-educacao | 10 | 10 | – | 2026-12-06 14:33 |
| agencia-brasil-saude | 10 | 10 | – | 2026-12-05 17:34 |
| bbc-brasil | 31 | 30 | `too_old`: 1 | 2026-12-06 19:00 |
| g1-geral / -politica / -economia / -mundo / -tecnologia / -educacao | 100 cada | 100 cada | – | 2026-12-06 (12:18 a 19:41) |
| camara-noticias | 20 | 20 | – | 2026-12-04 21:46 |

Análise dos 710 itens aceitos (script descartável, mesmo parser; não escreve em banco):

* **630 URLs canônicas únicas** → 69 URLs aparecem em mais de uma fonte (G1 capa × editoria, Agência Brasil últimas × Política/Educação). É exatamente o caso que `UNIQUE(original_url)` resolve.
* **0** itens com data futura, **0** com mais de 30 dias aceitos, **0** links não-`https`, **0** com parâmetros de rastreamento restantes, **0** títulos curtos ou com HTML residual. `content_hash` igual com URLs diferentes: **0** (a limitação “URLs diferentes não são unificadas” não se manifestou nesta amostra).
* Hosts finais: `g1.globo.com` 600, `agenciabrasil.ebc.com.br` 60, `www.bbc.com` 30, `www.camara.leg.br` 20 — os 4 hosts liberados a `assertSafeFeedUrl` e coerentes com as `baseUrl` das fontes.
* **Achado → correção:** 15 das 69 matérias repetidas estavam numa fonte geral **e** numa específica; com “quem chega primeiro vence” (e coleta concorrente) uma matéria de política podia ficar como `geral` e sumir do filtro Política. Corrigido (linha “capa e editoria” acima). Outras 54 matérias saem em **duas editorias** (ex.: G1 Economia × Tecnologia, 20 casos): o app tem **uma** categoria por matéria, então vale a primeira editoria coletada — decisão simples e estável, registrada aqui; se quiser múltiplas categorias, é mudança de modelo (tabela de rótulos).

Como reproduzir no seu computador: `npm run news:verify`. Dentro do sandbox de build o `fetch` nativo do Node ignora o proxy do ambiente; lá, use `NODE_USE_ENV_PROXY=1 npm run news:verify` (e os 4 hosts precisam estar liberados na rede do ambiente). Em uma máquina comum nada disso é necessário.

### Status honesto

* **O que este teste prova:** o parser/normalizador lê os 14 feeds reais, as datas são as publicadas, não há data inventada e a deduplicação por URL canônica é necessária e funciona na amostra.
* **O que ainda NÃO foi provado:** a coleta **gravando no Supabase** (Edge Function em Deno + `pg_cron`/`pg_net`, RLS de leitura no app). Por isso as 14 fontes continuam `verification_status = 'unverified'` no seed: só viram `ok` quando o pipeline real coletar com sucesso (`refreshSource`). Depois do primeiro ciclo: `select slug, verification_status, last_success_at, last_error from news_sources order by slug;`.
* **Achado no stack real do Supabase (CI, 2026-12-06):** com a coleta gravando de verdade, 6 das 6 fontes do G1 falharam com `URI too long`: a deduplicação consultava `in.(…)` com 100 URLs de ~110 caracteres na própria URL da requisição, acima do limite de ~8 KB do gateway. Correção: os lotes agora também respeitam um orçamento de **4 000 caracteres codificados** (`chunkUrls`, com teste de regressão). Foi o primeiro defeito que só apareceu fora do PGlite/mocks.
* Feeds mudam: a verificação vale para o instante do teste. O pipeline trata mudança futura (feed vazio/abandonado = falha visível, notícias antigas preservadas).

## Testes

`supabase/functions/_shared/news/__tests__` cobre: parser (RSS/Atom/RDF, CDATA, entidades), normalização/canonicalização, datas, deduplicação,
frequência/backoff, falha preservando notícias antigas, **feed vazio/abandonado = falha**, download seguro (redirecionamentos revalidados, laço, limite de bytes, charset),
catálogo de fontes (14, slugs e URLs únicos, anti-SSRF, frequência válida, G1 Ciência fora). A coleta contra feeds reais é verificada à parte por `npm run news:verify` (resultado acima); o teste automatizado usa feeds simulados.
