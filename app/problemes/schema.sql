-- Run once in Supabase → SQL Editor. No login: anyone with the public key can
-- read, add and close problems. Nobody can delete or overwrite.

create table public.problems (
  id uuid primary key,
  map text not null check (map in ('grange', 'serre')),
  x real not null,
  y real not null,
  photo_path text,
  voice_path text not null,
  -- Filled by the describe-problem function.
  title text,
  transcript text,
  summary text[],
  -- logged_by, fixed_by: unused and unreadable until people are identified.
  logged_by text,
  logged_at timestamptz not null default now(),
  fixed_by text,
  fixed_at timestamptz
);

alter table public.problems enable row level security;
revoke all on public.problems from anon, authenticated;
-- Column grant: when and title can't be sent by the client.
grant select (id, map, x, y, photo_path, voice_path, title, transcript, summary, logged_at, fixed_at) on public.problems to anon;
grant insert (id, map, x, y, photo_path, voice_path) on public.problems to anon;
create policy "anyone reads" on public.problems for select to anon using (true);
create policy "anyone logs" on public.problems for insert to anon with check (true);

create function public.fix_problem(problem_id uuid)
returns void language sql security definer set search_path = '' as $$
  update public.problems
  set fixed_at = now()
  where id = problem_id and fixed_at is null;
$$;
revoke all on function public.fix_problem from public, authenticated;
grant execute on function public.fix_problem to anon;

create function public.reopen_problem(problem_id uuid)
returns void language sql security definer set search_path = '' as $$
  update public.problems set fixed_at = null where id = problem_id;
$$;
revoke all on function public.reopen_problem from public, authenticated;
grant execute on function public.reopen_problem to anon;

insert into storage.buckets (id, name, public) values ('problems', 'problems', false);
create policy "anyone reads problem media" on storage.objects
  for select to anon using (bucket_id = 'problems');
create policy "anyone adds problem media" on storage.objects
  for insert to anon with check (bucket_id = 'problems');
