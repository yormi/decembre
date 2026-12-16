-- Run once in Supabase → SQL Editor.
-- Also: Authentication → Sign In / Providers → turn off "Allow new users to sign up".

create table public.problems (
  id uuid primary key,
  map text not null check (map in ('grange', 'serre')),
  x real not null,
  y real not null,
  photo_path text,
  voice_path text,
  logged_by text not null default split_part(auth.jwt() ->> 'email', '@', 1),
  logged_at timestamptz not null default now(),
  fixed_by text,
  fixed_at timestamptz,
  fix_photo_path text,
  check (photo_path is not null or voice_path is not null)
);

alter table public.problems enable row level security;
revoke all on public.problems from anon, authenticated;
-- Column grant: who and when can't be sent by the client.
grant select on public.problems to authenticated;
grant insert (id, map, x, y, photo_path, voice_path) on public.problems to authenticated;
create policy "team reads" on public.problems for select to authenticated using (true);
create policy "team logs" on public.problems for insert to authenticated with check (true);

create function public.fix_problem(problem_id uuid, photo_path text)
returns void language sql security definer set search_path = '' as $$
  update public.problems
  set fixed_at = now(),
      fixed_by = split_part(auth.jwt() ->> 'email', '@', 1),
      fix_photo_path = fix_problem.photo_path
  where id = problem_id and fixed_at is null;
$$;
revoke all on function public.fix_problem from public, anon;
grant execute on function public.fix_problem to authenticated;

insert into storage.buckets (id, name, public) values ('problems', 'problems', false);
create policy "team reads problem media" on storage.objects
  for select to authenticated using (bucket_id = 'problems');
create policy "team adds problem media" on storage.objects
  for insert to authenticated with check (bucket_id = 'problems');
