create table questions (
  id serial primary key,
  date date unique not null,
  text text not null,
  option_a text not null,
  option_b text not null
);
create table votes (
  question_id int not null references questions(id),
  anon_id uuid not null,
  country text,
  city text,
  choice char(1) not null check (choice in ('a','b')),
  guess int not null check (guess between 0 and 100),
  created_at timestamptz not null default now(),
  primary key (question_id, anon_id)
);
-- no policies: only the server's secret key can read or write
alter table questions enable row level security;
alter table votes enable row level security;

create function vote_counts(qid int) returns json language sql as $$
  select coalesce(json_agg(t), '[]') from (
    select country, city, choice, count(*)::int as n
    from votes where question_id = qid group by 1,2,3
  ) t
$$;
revoke execute on function vote_counts(int) from public, anon, authenticated;
