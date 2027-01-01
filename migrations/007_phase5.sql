alter table bookings add column if not exists price numeric not null default 0;
alter table bookings add column if not exists deposit numeric not null default 0;
alter table bookings add column if not exists balance numeric not null default 0;
alter table bookings add column if not exists cancelled_at timestamptz;
alter table bookings add column if not exists cancelled_by text not null default '';
alter table bookings add column if not exists cancel_reason text not null default '';

create table if not exists waiting_list (
  id uuid primary key,
  realm text not null check (realm in ('production', 'preview')),
  name text not null,
  phone text not null default '',
  pet_name text not null default '',
  species text not null default 'dog',
  start_date date,
  end_date date,
  notes text not null default '',
  status text not null default 'waiting',
  created_by text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists incidents (
  id uuid primary key,
  realm text not null check (realm in ('production', 'preview')),
  pet_id uuid,
  cage text not null default '',
  text text not null,
  created_by text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists staff_prefs (
  realm text not null check (realm in ('production', 'preview')),
  email text not null,
  notify_bookings boolean not null default true,
  primary key (realm, email)
);

create table if not exists push_subs (
  realm text not null check (realm in ('production', 'preview')),
  email text not null,
  endpoint text not null,
  p256dh text not null,
  auth text not null,
  primary key (realm, endpoint)
);

create table if not exists notice_reads (
  realm text not null check (realm in ('production', 'preview')),
  email text not null,
  notice_key text not null,
  read_at timestamptz not null default now(),
  primary key (realm, email, notice_key)
);
