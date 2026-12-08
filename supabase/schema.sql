create table public.civic_watch_jurisdictions (
  id text primary key check (id ~ '^[a-z][a-z0-9-]{0,59}$'),
  name text not null unique,
  region text not null check (region in ('north','central','south','east','islands')),
  ordinal smallint not null unique check (ordinal between 1 and 22),
  government_url text not null check (government_url ~ '^https://[^[:space:]]+$')
);

create table public.civic_watch_terms (
  jurisdiction_id text not null references public.civic_watch_jurisdictions(id),
  election_year smallint not null check (election_year between 2000 and 2100),
  executive_name text not null,
  office text not null check (office in ('市長','縣長')),
  term_start date not null,
  term_end date not null,
  result_url text not null check (result_url ~ '^https://[^[:space:]]+$'),
  bulletin_url text not null check (bulletin_url ~ '^https://[^[:space:]]+$'),
  primary key (jurisdiction_id, election_year),
  check (term_end > term_start)
);

create table public.civic_watch_cases (
  id text primary key check (id ~ '^[a-z0-9][a-z0-9-]{0,79}$'),
  jurisdiction_id text not null,
  election_year smallint not null,
  kind text not null check (kind in ('promise','policy')),
  topic text not null check (topic in (
    'transit','housing','care','economy','environment','education',
    'infrastructure','governance','safety','culture','sport','space','other'
  )),
  title text not null check (char_length(title) between 1 and 120),
  summary text not null check (char_length(summary) between 1 and 1500),
  owner_label text not null,
  scope_label text not null,
  deadline text,
  evidence_needed text,
  foreign key (jurisdiction_id, election_year)
    references public.civic_watch_terms(jurisdiction_id, election_year)
);

create table public.civic_watch_events (
  id text primary key check (id ~ '^[a-z0-9][a-z0-9-]{0,119}$'),
  case_id text not null references public.civic_watch_cases(id),
  event_on date not null,
  date_precision text not null default 'day' check (date_precision in ('day','month')),
  stage text not null check (stage in ('recorded','planning','ongoing','done','pending','delayed')),
  headline text not null check (char_length(headline) between 1 and 160),
  note text not null check (char_length(note) between 1 and 1500),
  source_kind text not null check (source_kind in (
    'bulletin','official','project','meeting','procurement','media','other'
  )),
  source_title text not null,
  source_url text not null check (source_url ~ '^https://[^[:space:]]+$'),
  recorded_at timestamptz not null default now(),
  unique (case_id, event_on, headline, source_url)
);

create table public.civic_watch_checks (
  check_day date primary key,
  checked_at timestamptz not null default now(),
  result text not null check (result in ('checked','partial')),
  jurisdictions_checked smallint not null check (jurisdictions_checked between 0 and 22),
  events_added integer not null check (events_added >= 0),
  summary text not null check (char_length(summary) between 1 and 1200)
);

create index civic_watch_cases_jurisdiction_term on public.civic_watch_cases(jurisdiction_id, election_year);
create index civic_watch_events_timeline on public.civic_watch_events(case_id, event_on desc, recorded_at desc);

alter table public.civic_watch_jurisdictions enable row level security;
alter table public.civic_watch_terms enable row level security;
alter table public.civic_watch_cases enable row level security;
alter table public.civic_watch_events enable row level security;
alter table public.civic_watch_checks enable row level security;

revoke all on public.civic_watch_jurisdictions, public.civic_watch_terms,
  public.civic_watch_cases, public.civic_watch_events, public.civic_watch_checks
  from public, anon, authenticated;
grant select on public.civic_watch_jurisdictions, public.civic_watch_terms,
  public.civic_watch_cases, public.civic_watch_events, public.civic_watch_checks
  to anon, authenticated;

create policy "Read public jurisdictions" on public.civic_watch_jurisdictions for select to anon, authenticated using (true);
create policy "Read public terms" on public.civic_watch_terms for select to anon, authenticated using (true);
create policy "Read public cases" on public.civic_watch_cases for select to anon, authenticated using (true);
create policy "Read public evidence" on public.civic_watch_events for select to anon, authenticated using (true);
create policy "Read public check summaries" on public.civic_watch_checks for select to anon, authenticated using (true);

create function public.civic_watch_snapshot()
returns jsonb
language sql
stable
security invoker
set search_path = ''
as $snapshot$
  select jsonb_build_object(
    'jurisdictions', coalesce((select jsonb_agg(to_jsonb(j) order by j.ordinal) from public.civic_watch_jurisdictions j), '[]'::jsonb),
    'terms', coalesce((select jsonb_agg(to_jsonb(t) order by t.election_year desc, t.jurisdiction_id) from public.civic_watch_terms t), '[]'::jsonb),
    'cases', coalesce((select jsonb_agg(to_jsonb(c) order by c.id) from public.civic_watch_cases c), '[]'::jsonb),
    'events', coalesce((select jsonb_agg(to_jsonb(e) order by e.event_on desc, e.recorded_at desc, e.id) from public.civic_watch_events e), '[]'::jsonb),
    'checks', coalesce((select jsonb_agg(to_jsonb(d) order by d.check_day desc) from
      (select * from public.civic_watch_checks order by check_day desc limit 14) d), '[]'::jsonb)
  );
$snapshot$;

revoke execute on function public.civic_watch_snapshot() from public, anon, authenticated;
grant execute on function public.civic_watch_snapshot() to anon, authenticated;
