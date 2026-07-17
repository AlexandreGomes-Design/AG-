-- =====================================================================
--  Sistema AG — estrutura do banco (Supabase / PostgreSQL)
--  Cole isto no Supabase → SQL Editor → New query → Run.
--  Cria: workspace (o estúdio), membros (você + futuros funcionários)
--  e o documento de dados do sistema. Já com segurança (RLS) por usuário.
-- =====================================================================

-- 1. Workspace = o estúdio (cada conta tem o seu; no futuro, compartilhado com a equipe)
create table if not exists workspaces (
  id uuid primary key default gen_random_uuid(),
  nome text default 'Estúdio AG',
  owner uuid references auth.users not null,
  created_at timestamptz default now()
);

-- 2. Membros do workspace (Fase 2: convidar funcionários é inserir linhas aqui)
create table if not exists workspace_members (
  workspace_id uuid references workspaces on delete cascade,
  user_id uuid references auth.users on delete cascade,
  role text default 'membro',
  primary key (workspace_id, user_id)
);

-- 3. Os dados do sistema inteiro, num documento JSON por workspace
create table if not exists workspace_data (
  workspace_id uuid primary key references workspaces on delete cascade,
  data jsonb default '{}'::jsonb,
  updated_at timestamptz default now()
);

-- ---------- Segurança (Row Level Security) ----------
alter table workspaces        enable row level security;
alter table workspace_members enable row level security;
alter table workspace_data    enable row level security;

create policy "ver meus workspaces" on workspaces for select
  using (id in (select workspace_id from workspace_members where user_id = auth.uid()));

create policy "ver minhas associacoes" on workspace_members for select
  using (user_id = auth.uid());

create policy "ler dados do meu workspace" on workspace_data for select
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid()));

create policy "gravar dados do meu workspace" on workspace_data for all
  using (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid()))
  with check (workspace_id in (select workspace_id from workspace_members where user_id = auth.uid()));

-- ---------- Ao criar um usuário, monta o estúdio dele automaticamente ----------
create or replace function handle_new_user() returns trigger as $$
declare ws uuid;
begin
  insert into workspaces (owner) values (new.id) returning id into ws;
  insert into workspace_members (workspace_id, user_id, role) values (ws, new.id, 'dono');
  insert into workspace_data (workspace_id, data) values (ws, '{}'::jsonb);
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- ---------- Tempo real (sincroniza entre aparelhos ao vivo) ----------
-- Se der erro "already member", pode ignorar — já está habilitado.
alter publication supabase_realtime add table workspace_data;
