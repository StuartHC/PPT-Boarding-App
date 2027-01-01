alter table staff add column if not exists role text not null default 'staff';
update staff set role = 'admin' where email = 'stuart@premierpettravel.com';

create table if not exists audit_log (
  id uuid primary key,
  realm text not null check (realm in ('production', 'preview')),
  at timestamptz not null default now(),
  who text not null default '',
  action text not null,
  detail text not null default '',
  reason text not null default ''
);

create index if not exists audit_log_realm_at_idx on audit_log (realm, at desc);
