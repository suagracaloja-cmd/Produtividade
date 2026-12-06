-- GERADO por scripts/build-seed.ts a partir de content/. NÃO EDITE À MÃO.

begin;

insert into public.news_sources (id, slug, name, base_url, feed_url, category, language, min_interval_minutes, license_note) values ('17a3f6a2-bad5-5f95-9e1d-d638bbd5b266', 'agencia-brasil-ultimas', 'Agência Brasil', 'https://agenciabrasil.ebc.com.br', 'https://agenciabrasil.ebc.com.br/rss/ultimasnoticias/feed.xml', 'brasil', 'pt', 60, 'Agência Brasil (EBC): reprodução permitida com crédito. O app exibe título, resumo do feed e link para a matéria original.')
on conflict (id) do update set name = excluded.name, base_url = excluded.base_url, feed_url = excluded.feed_url, category = excluded.category, min_interval_minutes = excluded.min_interval_minutes, license_note = excluded.license_note;

insert into public.news_sources (id, slug, name, base_url, feed_url, category, language, min_interval_minutes, license_note) values ('b35274b4-2067-526d-9f6b-123c45d7a042', 'agencia-brasil-politica', 'Agência Brasil · Política', 'https://agenciabrasil.ebc.com.br', 'https://agenciabrasil.ebc.com.br/rss/politica/feed.xml', 'politica', 'pt', 60, 'Agência Brasil (EBC): reprodução permitida com crédito. O app exibe título, resumo do feed e link para a matéria original.')
on conflict (id) do update set name = excluded.name, base_url = excluded.base_url, feed_url = excluded.feed_url, category = excluded.category, min_interval_minutes = excluded.min_interval_minutes, license_note = excluded.license_note;

insert into public.news_sources (id, slug, name, base_url, feed_url, category, language, min_interval_minutes, license_note) values ('f120c5d8-8f1a-5883-bca5-beeee7621d60', 'agencia-brasil-economia', 'Agência Brasil · Economia', 'https://agenciabrasil.ebc.com.br', 'https://agenciabrasil.ebc.com.br/rss/economia/feed.xml', 'economia', 'pt', 60, 'Agência Brasil (EBC): reprodução permitida com crédito. O app exibe título, resumo do feed e link para a matéria original.')
on conflict (id) do update set name = excluded.name, base_url = excluded.base_url, feed_url = excluded.feed_url, category = excluded.category, min_interval_minutes = excluded.min_interval_minutes, license_note = excluded.license_note;

insert into public.news_sources (id, slug, name, base_url, feed_url, category, language, min_interval_minutes, license_note) values ('db61fe3d-1093-515e-969b-d605782b6240', 'agencia-brasil-internacional', 'Agência Brasil · Internacional', 'https://agenciabrasil.ebc.com.br', 'https://agenciabrasil.ebc.com.br/rss/internacional/feed.xml', 'mundo', 'pt', 60, 'Agência Brasil (EBC): reprodução permitida com crédito. O app exibe título, resumo do feed e link para a matéria original.')
on conflict (id) do update set name = excluded.name, base_url = excluded.base_url, feed_url = excluded.feed_url, category = excluded.category, min_interval_minutes = excluded.min_interval_minutes, license_note = excluded.license_note;

insert into public.news_sources (id, slug, name, base_url, feed_url, category, language, min_interval_minutes, license_note) values ('f66ca5bb-65cc-5e68-b34c-306f1eda08f7', 'agencia-brasil-educacao', 'Agência Brasil · Educação', 'https://agenciabrasil.ebc.com.br', 'https://agenciabrasil.ebc.com.br/rss/educacao/feed.xml', 'educacao', 'pt', 120, 'Agência Brasil (EBC): reprodução permitida com crédito. O app exibe título, resumo do feed e link para a matéria original.')
on conflict (id) do update set name = excluded.name, base_url = excluded.base_url, feed_url = excluded.feed_url, category = excluded.category, min_interval_minutes = excluded.min_interval_minutes, license_note = excluded.license_note;

insert into public.news_sources (id, slug, name, base_url, feed_url, category, language, min_interval_minutes, license_note) values ('772b9fad-f519-5b3e-83d8-7411276eceee', 'bbc-brasil', 'BBC News Brasil', 'https://www.bbc.com/portuguese', 'https://feeds.bbci.co.uk/portuguese/rss.xml', 'geral', 'pt', 60, 'BBC News Brasil: o app exibe apenas título, resumo do feed e link para a matéria original, conforme o uso de RSS permitido pela BBC para fins não comerciais.')
on conflict (id) do update set name = excluded.name, base_url = excluded.base_url, feed_url = excluded.feed_url, category = excluded.category, min_interval_minutes = excluded.min_interval_minutes, license_note = excluded.license_note;

insert into public.news_sources (id, slug, name, base_url, feed_url, category, language, min_interval_minutes, license_note) values ('b99f152c-01b9-59e5-93e0-8e9763375793', 'g1-geral', 'G1', 'https://g1.globo.com', 'https://g1.globo.com/rss/g1/', 'geral', 'pt', 60, 'G1: o app exibe apenas título, resumo do feed e link para a matéria original.')
on conflict (id) do update set name = excluded.name, base_url = excluded.base_url, feed_url = excluded.feed_url, category = excluded.category, min_interval_minutes = excluded.min_interval_minutes, license_note = excluded.license_note;

insert into public.news_sources (id, slug, name, base_url, feed_url, category, language, min_interval_minutes, license_note) values ('5defcc53-3fe2-51f3-a205-60dd6d04590f', 'g1-politica', 'G1 · Política', 'https://g1.globo.com/politica/', 'https://g1.globo.com/rss/g1/politica/', 'politica', 'pt', 60, 'G1: o app exibe apenas título, resumo do feed e link para a matéria original.')
on conflict (id) do update set name = excluded.name, base_url = excluded.base_url, feed_url = excluded.feed_url, category = excluded.category, min_interval_minutes = excluded.min_interval_minutes, license_note = excluded.license_note;

insert into public.news_sources (id, slug, name, base_url, feed_url, category, language, min_interval_minutes, license_note) values ('b24096c9-3498-5ff5-b3be-0b198751dedc', 'g1-economia', 'G1 · Economia', 'https://g1.globo.com/economia/', 'https://g1.globo.com/rss/g1/economia/', 'economia', 'pt', 60, 'G1: o app exibe apenas título, resumo do feed e link para a matéria original.')
on conflict (id) do update set name = excluded.name, base_url = excluded.base_url, feed_url = excluded.feed_url, category = excluded.category, min_interval_minutes = excluded.min_interval_minutes, license_note = excluded.license_note;

insert into public.news_sources (id, slug, name, base_url, feed_url, category, language, min_interval_minutes, license_note) values ('b640f0d6-9ee1-591f-811f-acf0bf6fa064', 'g1-mundo', 'G1 · Mundo', 'https://g1.globo.com/mundo/', 'https://g1.globo.com/rss/g1/mundo/', 'mundo', 'pt', 60, 'G1: o app exibe apenas título, resumo do feed e link para a matéria original.')
on conflict (id) do update set name = excluded.name, base_url = excluded.base_url, feed_url = excluded.feed_url, category = excluded.category, min_interval_minutes = excluded.min_interval_minutes, license_note = excluded.license_note;

insert into public.news_sources (id, slug, name, base_url, feed_url, category, language, min_interval_minutes, license_note) values ('5b5a8e77-ad17-557b-858e-2e41b4ad1cf5', 'g1-tecnologia', 'G1 · Tecnologia', 'https://g1.globo.com/tecnologia/', 'https://g1.globo.com/rss/g1/tecnologia/', 'tecnologia', 'pt', 120, 'G1: o app exibe apenas título, resumo do feed e link para a matéria original.')
on conflict (id) do update set name = excluded.name, base_url = excluded.base_url, feed_url = excluded.feed_url, category = excluded.category, min_interval_minutes = excluded.min_interval_minutes, license_note = excluded.license_note;

insert into public.news_sources (id, slug, name, base_url, feed_url, category, language, min_interval_minutes, license_note) values ('ff8b18be-d145-5f92-8300-343313677561', 'g1-ciencia', 'G1 · Ciência e Saúde', 'https://g1.globo.com/ciencia-e-saude/', 'https://g1.globo.com/rss/g1/ciencia-e-saude/', 'ciencia', 'pt', 120, 'G1: o app exibe apenas título, resumo do feed e link para a matéria original.')
on conflict (id) do update set name = excluded.name, base_url = excluded.base_url, feed_url = excluded.feed_url, category = excluded.category, min_interval_minutes = excluded.min_interval_minutes, license_note = excluded.license_note;

insert into public.news_sources (id, slug, name, base_url, feed_url, category, language, min_interval_minutes, license_note) values ('40c10252-1e83-5c40-9881-c9bdd397c591', 'g1-educacao', 'G1 · Educação', 'https://g1.globo.com/educacao/', 'https://g1.globo.com/rss/g1/educacao/', 'educacao', 'pt', 120, 'G1: o app exibe apenas título, resumo do feed e link para a matéria original.')
on conflict (id) do update set name = excluded.name, base_url = excluded.base_url, feed_url = excluded.feed_url, category = excluded.category, min_interval_minutes = excluded.min_interval_minutes, license_note = excluded.license_note;

insert into public.news_sources (id, slug, name, base_url, feed_url, category, language, min_interval_minutes, license_note) values ('20be14e3-015d-5f00-a926-95bd78a565a1', 'camara-noticias', 'Agência Câmara', 'https://www.camara.leg.br/noticias', 'https://www.camara.leg.br/noticias/rss/ultimas-noticias', 'politica', 'pt', 60, 'Agência Câmara: conteúdo institucional público; o app exibe título, resumo e link.')
on conflict (id) do update set name = excluded.name, base_url = excluded.base_url, feed_url = excluded.feed_url, category = excluded.category, min_interval_minutes = excluded.min_interval_minutes, license_note = excluded.license_note;

commit;
