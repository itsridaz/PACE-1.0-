-- Run once in Supabase > SQL Editor.
create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null check (char_length(trim(title)) > 0),
  description text not null default '',
  category text not null default 'Study',
  priority text not null default 'Medium',
  status text not null default 'pending' check (status in ('pending', 'started', 'completed')),
  planned_at timestamptz not null,
  started_at timestamptz,
  completed_at timestamptz,
  created_at timestamptz not null default now()
);

create index tasks_user_id_idx on public.tasks (user_id);

-- Each user can only see and change their own tasks.
alter table public.tasks enable row level security;

create policy "Users manage their own tasks" on public.tasks
  for all to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

grant select, insert, update, delete on public.tasks to authenticated;
