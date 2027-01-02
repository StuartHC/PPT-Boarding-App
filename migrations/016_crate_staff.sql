insert into staff (email, name, active, role)
values
  ('patri@premierpettravel.com', 'Patri', true, 'staff'),
  ('finca@premierpettravel.com', 'Finca', true, 'staff')
on conflict (email) do update set name = excluded.name, active = true;

update staff set role = 'manager'
where email in ('lucy@premierpettravel.com', 'james@premierpettravel.com')
  and role <> 'admin';

update staff set name = 'James Parsons'
where email = 'james@premierpettravel.com' and name = 'James';
