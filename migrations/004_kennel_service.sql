alter table kennel_care add column if not exists out_of_service boolean not null default false;
alter table kennel_care add column if not exists oos_at timestamptz;
alter table kennel_care add column if not exists oos_by text not null default '';
