create table families (
  id uuid primary key,
  realm text not null check (realm in ('production', 'preview')),
  name text not null,
  phone text not null default '',
  created_by text not null default '',
  created_at timestamptz not null default now(),
  updated_by text not null default '',
  updated_at timestamptz
);

create table pets (
  id uuid primary key,
  realm text not null check (realm in ('production', 'preview')),
  family_id uuid not null references families (id) on delete cascade,
  species text not null check (species in ('dog', 'cat')),
  name text not null,
  breed text not null default '',
  size text not null check (size in ('P', 'M', 'G', 'XG', 'C')),
  food text not null default '',
  meds text not null default '',
  notes text not null default '',
  meds_start date,
  meds_end date,
  alerts text[] not null default '{}',
  alerts_note text not null default '',
  created_by text not null default '',
  created_at timestamptz not null default now(),
  updated_by text not null default '',
  updated_at timestamptz
);

create table bookings (
  id uuid primary key,
  realm text not null check (realm in ('production', 'preview')),
  family_id uuid not null references families (id) on delete cascade,
  pet_ids uuid[] not null,
  cage text not null,
  start_date date not null,
  end_date date not null,
  grooming_ids uuid[] not null default '{}',
  vet_ids uuid[] not null default '{}',
  mix_fams uuid[] not null default '{}',
  mix_by text not null default '',
  mix_at timestamptz,
  size_ok boolean not null default false,
  size_ok_by text not null default '',
  size_ok_at timestamptz,
  created_by text not null default '',
  created_at timestamptz not null default now(),
  updated_by text not null default '',
  updated_at timestamptz,
  check (end_date > start_date)
);

create table observations (
  id uuid primary key,
  realm text not null check (realm in ('production', 'preview')),
  pet_id uuid not null references pets (id) on delete cascade,
  at timestamptz not null,
  tags text[] not null default '{}',
  text text not null default '',
  kind text not null default 'note',
  issue_id uuid,
  status text not null default '',
  created_by text not null default '',
  created_at timestamptz not null default now(),
  updated_by text not null default '',
  updated_at timestamptz
);

create index families_realm_idx on families (realm);
create index pets_family_idx on pets (family_id);
create index pets_realm_idx on pets (realm);
create index bookings_realm_end_idx on bookings (realm, end_date);
create index observations_pet_idx on observations (pet_id);
create index observations_realm_at_idx on observations (realm, at);
create index observations_issue_idx on observations (issue_id);
