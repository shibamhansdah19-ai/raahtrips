-- Seed 7 Odisha Destinations, 6 Self-Drive Vehicles & 6 Curated Packages
-- Applied to Supabase project zbdfcgbvggzrfiposhgm (raahtrips-com) via migration `seed_raahtrips_catalog`.
select
  (select count(*) from public.destinations) as destinations_count,
  (select count(*) from public.packages) as packages_count,
  (select count(*) from public.self_drive_vehicles) as vehicles_count;
