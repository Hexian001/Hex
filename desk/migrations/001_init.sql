create table if not exists access_requests (
  id serial primary key,
  name text not null,
  email text not null,
  plan text not null,
  note text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists desk_state (
  id integer primary key,
  payload jsonb not null,
  updated_at timestamptz not null default now()
);
