-- 0013 · handle_new_user() é função de GATILHO (auth.users → profiles/user_preferences) e nunca deve ser chamada pela API REST.
-- No Supabase hospedado os privilégios padrão do schema public concedem EXECUTE a anon e authenticated em funções novas, então
-- /rest/v1/rpc/handle_new_user ficava exposta (apontado pelo linter de segurança do Supabase). O gatilho continua funcionando: o
-- EXECUTE só é conferido quando o gatilho é CRIADO, não a cada disparo.
revoke all on function public.handle_new_user() from public, anon, authenticated;
