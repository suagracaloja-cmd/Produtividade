# OLVE — Evolve News (jornal)

Regra de ouro: **só aparece notícia realmente coletada de uma fonte**, com data real e link para o original. Sem coleta, a tela
mostra estado vazio e o horário/erro da última tentativa — nunca conteúdo inventado, antigo apresentado como atual ou "exemplos".

## Pipeline (`supabase/functions/news-refresh` + `_shared/news`)

1. Agendador (`pg_cron` + `pg_net`, ver `SETUP.md`) chama a função com `x-cron-secret`.
2. Seleciona fontes **vencidas** (`min_interval_minutes`, com *backoff* exponencial após falhas: intervalo × 2^falhas, máx. 24 h).
3. Busca o feed (https, timeout 12 s, ≤ 2 MB, *User-Agent* identificado; hosts privados/locais bloqueados — SSRF).
4. Interpreta RSS 2.0 / Atom / RDF; remove HTML; só aceita links `http(s)`; URL canônica sem parâmetros de rastreamento.
5. Data: somente a **data publicada real** do feed. Item sem data válida, no futuro (> 1 h) ou com mais de 30 dias é descartado (`bad_date`/`too_old`).
6. Deduplicação por `original_url` e `content_hash` (SHA-256). Resumos exibidos = trecho do próprio feed.
7. Sucesso: `last_success_at`, `verification_status='ok'`, falhas zeradas. Falha: `last_error`, `failures+1`; **notícias antigas são preservadas**;
   após 12 falhas seguidas a fonte é desativada (reativável).

## O que o app mostra

Aviso de "última coleta"/falhas por fonte (`get_news_status`), categorias, busca por título, favoritos, histórico, assuntos de interesse e
selo "Publicada em …" para itens com mais de 7 dias. A opção "Analisar com IA" só gera conteúdo a partir do **texto recuperado** (≥ 80 caracteres)
e rotula o resultado como feito por IA; sem provedor, o app explica e segue normal.

## Fontes

`news_sources` (seed) traz 14 candidatas — Agência Brasil (EBC; reprodução com crédito), BBC News Brasil, G1, entre outras — todas com
`verification_status = 'unverified'` porque, no ambiente em que foram preparadas, não havia acesso à internet para confirmar as URLs dos feeds.
**Ação necessária:** após o primeiro ciclo de coleta, consulte `select slug, verification_status, last_error from news_sources;` e ajuste/remova as
que falharem. Respeite os termos de cada veículo: o app exibe título, resumo do feed e link para o original — nunca republica a matéria.
Reuters/AP (sem RSS oficial gratuito) e Valor Econômico (conteúdo pago) não foram incluídos.

## Testes

`supabase/functions/_shared/news/__tests__` cobre: parser (RSS/Atom/RDF, CDATA, entidades), normalização/canonicalização, datas, deduplicação,
frequência/backoff, falha preservando notícias antigas, SSRF e limites. **Não** foi testada contra feeds reais (rede bloqueada no build).
