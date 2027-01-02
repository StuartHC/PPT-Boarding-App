insert into staff (email, name, active, role)
values ('stuart@premierpettravel.com', 'Stuart', true, 'admin')
on conflict (email) do update set active = true, role = 'admin';
