create table if not exists crates (
  id serial primary key,
  realm text not null default 'production' check (realm in ('production', 'preview')),
  name text not null,
  code text not null,
  dimensions text not null,
  price_eur numeric(10, 2),
  low_threshold integer not null default 5,
  start_stock integer not null default 0,
  is_old boolean not null default false,
  sort_order integer not null default 0,
  internal_l numeric,
  internal_w numeric,
  internal_h numeric,
  external_l numeric,
  external_w numeric,
  external_h numeric,
  weight_kg numeric,
  model_code text,
  source_id integer,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (realm, name)
);

create unique index if not exists crates_model_code_uidx
  on crates (realm, model_code)
  where model_code is not null and model_code <> '';

create unique index if not exists crates_source_uidx
  on crates (realm, source_id)
  where source_id is not null;

create table if not exists movements (
  id serial primary key,
  realm text not null default 'production' check (realm in ('production', 'preview')),
  moved_on date not null,
  action text not null check (action in ('IN', 'OUT', 'COUNT')),
  crate_id integer not null references crates(id),
  qty integer not null check (qty >= 0),
  who text not null,
  client_name text,
  job_type text,
  awb_note text,
  dog_name text not null default '',
  awb_number text not null default '',
  ready_by text not null default '',
  build_job_id integer,
  source_id integer,
  created_at timestamptz not null default now(),
  created_by text
);

create unique index if not exists movements_source_uidx
  on movements (realm, source_id)
  where source_id is not null;
create index if not exists movements_crate_idx on movements (crate_id, moved_on, id);

create table if not exists build_jobs (
  id serial primary key,
  realm text not null default 'production' check (realm in ('production', 'preview')),
  status text not null default 'requested' check (status in ('requested', 'building', 'ready', 'dispatched', 'cancelled')),
  items jsonb not null,
  client_name text not null default '',
  dog_name text not null default '',
  job_type text not null default '',
  awb_number text not null default '',
  ready_by text not null default '',
  requested_by text not null,
  requested_by_email text not null default '',
  notes text not null default '',
  shipment_ref text,
  stock_posted boolean not null default false,
  building_at timestamptz,
  building_by text,
  dispatched_at timestamptz,
  dispatched_by text,
  cancelled_at timestamptz,
  cancelled_by text,
  built_by text,
  built_at timestamptz,
  photo_bytes bytea,
  photo_content_type text,
  source_id integer,
  created_at timestamptz not null default now()
);

create unique index if not exists build_jobs_shipment_ref_uidx
  on build_jobs (realm, shipment_ref)
  where shipment_ref is not null and shipment_ref <> '';
create unique index if not exists build_jobs_source_uidx
  on build_jobs (realm, source_id)
  where source_id is not null;

alter table movements drop constraint if exists movements_build_job_id_fkey;
alter table movements add constraint movements_build_job_id_fkey foreign key (build_job_id) references build_jobs(id);

create table if not exists stock_holds (
  id serial primary key,
  realm text not null default 'production' check (realm in ('production', 'preview')),
  build_job_id integer not null references build_jobs(id),
  crate_id integer not null references crates(id),
  qty integer not null check (qty > 0),
  released_at timestamptz,
  unique (build_job_id, crate_id)
);

create table if not exists build_events (
  id serial primary key,
  realm text not null default 'production' check (realm in ('production', 'preview')),
  build_job_id integer not null references build_jobs(id),
  from_status text,
  to_status text not null,
  who text not null,
  note text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists incoming_deliveries (
  id serial primary key,
  realm text not null default 'production' check (realm in ('production', 'preview')),
  crate_id integer not null references crates(id),
  qty integer not null check (qty > 0),
  expected_on date,
  supplier text not null default '',
  note text not null default '',
  received_at timestamptz,
  source_id integer,
  created_at timestamptz not null default now(),
  created_by text not null default ''
);

create unique index if not exists incoming_source_uidx
  on incoming_deliveries (realm, source_id)
  where source_id is not null;
