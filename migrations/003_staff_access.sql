create table if not exists staff (
  email text primary key,
  name text not null,
  active boolean not null default true
);

insert into staff (email, name) values
  ('stuart@premierpettravel.com', 'Stuart'),
  ('lucy@premierpettravel.com', 'Lucy'),
  ('james@premierpettravel.com', 'James'),
  ('jamesdimond@premierpettravel.com', 'James Dimond'),
  ('daniela@premierpettravel.com', 'Daniela'),
  ('grooming@premierpettravel.com', 'Grooming'),
  ('boarding@premierpettravel.com', 'Boarding'),
  ('hannah@premierpettravel.com', 'Hannah'),
  ('stacey@premierpettravel.com', 'Stacey')
on conflict (email) do nothing;

create table if not exists app_secrets (
  key text primary key,
  value text not null
);

insert into app_secrets (key, value) values
  ('session_epoch', '1')
on conflict (key) do nothing;

create table if not exists login_attempts (
  ip text not null,
  at timestamptz not null default now()
);

create index if not exists login_attempts_ip_at_idx on login_attempts (ip, at);
