-- OLVE · 0009 · cota diária atômica de IA (controle de custo)
-- Chamadas somente pela Edge Function (service_role). Clientes não executam nada daqui.

create or replace function public.reserve_ai_request(p_user uuid, p_daily_limit integer)
returns jsonb
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_today date := (now() at time zone 'America/Sao_Paulo')::date;
  v_requests integer;
begin
  if p_user is null or p_daily_limit is null or p_daily_limit < 1 then
    raise exception 'olve:validation' using errcode = 'P0001';
  end if;
  -- incrementa só se ainda houver cota; a condição do ON CONFLICT torna a reserva atômica
  insert into public.ai_usage as u (user_id, usage_date, requests)
  values (p_user, v_today, 1)
  on conflict (user_id, usage_date) do update set requests = u.requests + 1
    where u.requests < p_daily_limit
  returning u.requests into v_requests;

  if v_requests is null then
    select u.requests into v_requests from public.ai_usage u where u.user_id = p_user and u.usage_date = v_today;
    return jsonb_build_object('allowed', false, 'requests', coalesce(v_requests, 0), 'limit', p_daily_limit);
  end if;
  return jsonb_build_object('allowed', true, 'requests', v_requests, 'limit', p_daily_limit);
end;
$$;

-- devolve uma reserva quando o provedor falhou (a pessoa não deve perder cota por erro do serviço)
create or replace function public.release_ai_request(p_user uuid)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.ai_usage u set requests = greatest(u.requests - 1, 0)
  where u.user_id = p_user and u.usage_date = (now() at time zone 'America/Sao_Paulo')::date;
$$;

create or replace function public.record_ai_tokens(p_user uuid, p_input integer, p_output integer)
returns void
language sql
security definer
set search_path = ''
as $$
  update public.ai_usage u
  set input_tokens = u.input_tokens + greatest(coalesce(p_input, 0), 0),
      output_tokens = u.output_tokens + greatest(coalesce(p_output, 0), 0)
  where u.user_id = p_user and u.usage_date = (now() at time zone 'America/Sao_Paulo')::date;
$$;

revoke all on function public.reserve_ai_request(uuid, integer) from public, anon, authenticated;
revoke all on function public.release_ai_request(uuid) from public, anon, authenticated;
revoke all on function public.record_ai_tokens(uuid, integer, integer) from public, anon, authenticated;
grant execute on function public.reserve_ai_request(uuid, integer) to service_role;
grant execute on function public.release_ai_request(uuid) to service_role;
grant execute on function public.record_ai_tokens(uuid, integer, integer) to service_role;
-- check_rate_limit também é chamada pela Edge Function
grant execute on function public.check_rate_limit(text, integer, integer) to service_role;
