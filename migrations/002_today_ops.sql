alter table bookings add column if not exists checked_in_at timestamptz;
alter table bookings add column if not exists checked_in_by text not null default '';
alter table bookings add column if not exists checked_out_at timestamptz;
alter table bookings add column if not exists checked_out_by text not null default '';
alter table bookings add column if not exists arrive_time text not null default '';
alter table bookings add column if not exists collect_time text not null default '';

alter table pets add column if not exists photo text not null default '';

create table if not exists kennel_care (
  realm text not null check (realm in ('production', 'preview')),
  cage text not null,
  dirty boolean not null default false,
  dirty_at timestamptz,
  dirty_by text not null default '',
  cleaned_at timestamptz,
  cleaned_by text not null default '',
  primary key (realm, cage)
);

create table if not exists care_checks (
  id uuid primary key,
  realm text not null check (realm in ('production', 'preview')),
  day date not null,
  item text not null,
  done_at timestamptz not null default now(),
  done_by text not null default '',
  unique (realm, day, item)
);

create table if not exists handover_notes (
  id uuid primary key,
  realm text not null check (realm in ('production', 'preview')),
  day date not null,
  at timestamptz not null default now(),
  text text not null,
  created_by text not null default ''
);

create index if not exists care_checks_realm_day_idx on care_checks (realm, day);
create index if not exists handover_notes_realm_day_idx on handover_notes (realm, day);
