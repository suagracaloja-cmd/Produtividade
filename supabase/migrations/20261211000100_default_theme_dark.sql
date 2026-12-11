-- Tema padrão do OLVE: azul-marinho escuro. Quem nunca escolheu um tema (ficou no padrão antigo 'system') passa a usar o escuro;
-- a escolha explícita 'light' continua valendo, e 'system' ('Automático') continua disponível em Configurações.
alter table public.user_preferences alter column theme set default 'dark';
update public.user_preferences set theme = 'dark' where theme = 'system';
