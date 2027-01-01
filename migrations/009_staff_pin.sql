alter table staff add column if not exists pin_salt text not null default '';
alter table staff add column if not exists pin_hash text not null default '';

create table if not exists pin_attempts (
  email text not null,
  ip text not null,
  at timestamptz not null default now()
);

create index if not exists pin_attempts_email_at_idx on pin_attempts (email, at);
