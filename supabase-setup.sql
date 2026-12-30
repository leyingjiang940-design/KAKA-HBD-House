-- 在 Supabase 控制台 SQL Editor 里运行一次
create table public.notes (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 1 and 12),
  message text not null check (char_length(message) between 1 and 60),
  emoji text not null default '🎀',
  approved boolean not null default true
);

alter table public.notes enable row level security;

-- 任何人都可以直接留言，提交后立即显示（不需要审核）
create policy "anyone can leave a note"
  on public.notes for insert to anon
  with check (approved = true);

-- 访客只能读到已经审核通过的留言
create policy "approved notes are public"
  on public.notes for select to anon
  using (approved = true);

-- 审核：在 Table Editor 里把想展示的那一行的 approved 改成 true 即可
