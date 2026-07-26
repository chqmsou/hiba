-- Run this in the Supabase SQL editor to set up the archive.

create table if not exists public.responses (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  question_1 text,
  question_2 text,
  question_3 text,
  question_4 text,
  question_5 text,
  question_6 text,
  question_7 text,
  question_8 text,
  question_9 text,
  question_10 text
);

alter table public.responses enable row level security;

-- Anyone (including anonymous visitors) can submit a completed journey.
create policy "Anyone can insert a response"
  on public.responses
  for insert
  to anon, authenticated
  with check (true);

-- Only signed-in users (the admin) can read the archive back.
create policy "Authenticated users can read responses"
  on public.responses
  for select
  to authenticated
  using (true);
