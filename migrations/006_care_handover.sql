alter table care_checks add column if not exists pet_key text not null default '';
alter table care_checks add column if not exists cage text not null default '';
alter table care_checks add column if not exists note text not null default '';

alter table care_checks drop constraint if exists care_checks_realm_day_item_key;
create unique index if not exists care_checks_slot_uidx on care_checks (realm, day, item, pet_key, cage);

alter table handover_notes add column if not exists pet_id uuid;
alter table handover_notes add column if not exists cage text not null default '';
alter table handover_notes add column if not exists priority text not null default 'normal';
alter table handover_notes add column if not exists actions text not null default '';
alter table handover_notes add column if not exists ack_by text not null default '';
alter table handover_notes add column if not exists ack_at timestamptz;
