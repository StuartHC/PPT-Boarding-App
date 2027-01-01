alter table families add column if not exists emergency_name text not null default '';
alter table families add column if not exists emergency_phone text not null default '';

alter table pets add column if not exists age text not null default '';
alter table pets add column if not exists weight text not null default '';
alter table pets add column if not exists vaccine_info text not null default '';
alter table pets add column if not exists vaccine_expiry date;
alter table pets add column if not exists vet_name text not null default '';
alter table pets add column if not exists vet_phone text not null default '';
