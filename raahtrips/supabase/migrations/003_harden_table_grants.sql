-- Enforce strict least-privilege table grants on public tables (revokes default TRUNCATE/DELETE/UPDATE/SELECT from anon/authenticated)

revoke all on public.destinations from anon, authenticated, public;
revoke all on public.packages from anon, authenticated, public;
revoke all on public.self_drive_vehicles from anon, authenticated, public;
revoke all on public.package_inquiries from anon, authenticated, public;
revoke all on public.custom_itineraries from anon, authenticated, public;
revoke all on public.self_drive_bookings from anon, authenticated, public;
revoke all on public.contact_inquiries from anon, authenticated, public;

grant select on public.destinations to anon, authenticated;
grant select on public.packages to anon, authenticated;
grant select on public.self_drive_vehicles to anon, authenticated;

grant insert on public.package_inquiries to anon, authenticated;
grant insert on public.custom_itineraries to anon, authenticated;
grant insert on public.self_drive_bookings to anon, authenticated;
grant insert on public.contact_inquiries to anon, authenticated;

grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
