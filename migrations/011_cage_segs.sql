alter table bookings add column if not exists cage_segs jsonb not null default '[]'::jsonb;
