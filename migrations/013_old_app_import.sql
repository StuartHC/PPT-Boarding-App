alter table families add column if not exists source_id text not null default '';
alter table pets add column if not exists source_id text not null default '';
alter table bookings add column if not exists source_id text not null default '';
alter table observations add column if not exists source_id text not null default '';

alter table bookings add column if not exists overlap_open boolean not null default false;
alter table bookings add column if not exists overlap_same_family boolean not null default false;

create unique index if not exists families_realm_source_uidx on families (realm, source_id) where source_id <> '';
create unique index if not exists pets_realm_source_uidx on pets (realm, source_id) where source_id <> '';
create unique index if not exists bookings_realm_source_uidx on bookings (realm, source_id) where source_id <> '';
create unique index if not exists observations_realm_source_uidx on observations (realm, source_id) where source_id <> '';

create table if not exists import_snapshots (
  id uuid primary key,
  realm text not null check (realm in ('production', 'preview')),
  at timestamptz not null default now(),
  who text not null default '',
  families jsonb not null default '[]'::jsonb,
  pets jsonb not null default '[]'::jsonb,
  bookings jsonb not null default '[]'::jsonb,
  observations jsonb not null default '[]'::jsonb
);

create table if not exists import_state (
  key text primary key,
  value text not null default '',
  summary jsonb not null default '{}'::jsonb,
  at timestamptz not null default now()
);
