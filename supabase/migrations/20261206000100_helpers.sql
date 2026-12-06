-- OLVE · 0001 · helpers compartilhados
-- Convenções:
--  * toda função SECURITY DEFINER fixa `search_path = ''` e usa nomes totalmente qualificados;
--  * toda tabela do schema public tem RLS ligado e GRANTs explícitos e mínimos (nada de ALL para anon).

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- Normaliza texto para comparação de respostas (minúsculas, sem espaços nas pontas, espaços colapsados).
create or replace function public.normalize_answer(p_text text)
returns text
language sql
immutable
set search_path = ''
as $$
  select regexp_replace(lower(btrim(coalesce(p_text, ''))), '\s+', ' ', 'g');
$$;

-- Rate limit simples por chave (janela fixa). Uso interno: chamado por funções SECURITY DEFINER.
-- A tabela não tem GRANT para clientes.
create table public.rate_limits (
  key text primary key,
  window_start timestamptz not null default now(),
  hits integer not null default 0
);
alter table public.rate_limits enable row level security;
revoke all on public.rate_limits from anon, authenticated;

create or replace function public.check_rate_limit(p_key text, p_max integer, p_window_seconds integer)
returns boolean
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_hits integer;
begin
  insert into public.rate_limits as r (key, window_start, hits)
  values (p_key, now(), 1)
  on conflict (key) do update
    set window_start = case
          when r.window_start < now() - make_interval(secs => p_window_seconds) then now()
          else r.window_start end,
        hits = case
          when r.window_start < now() - make_interval(secs => p_window_seconds) then 1
          else r.hits + 1 end
  returning hits into v_hits;
  return v_hits <= p_max;
end;
$$;
revoke all on function public.check_rate_limit(text, integer, integer) from public, anon, authenticated;
