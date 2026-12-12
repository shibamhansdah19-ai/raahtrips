-- Raahtrips.com Complete Backend Database & Storage Schema (Project zbdfcgbvggzrfiposhgm / raahtrips-com)

create table if not exists public.destinations (
  id text primary key,
  name text not null,
  subtitle text not null,
  region text not null,
  category text not null check (category in ('heritage', 'coast', 'hills', 'wildlife')),
  self_drive_hub boolean not null default false,
  image_url text not null,
  distance_from_bbsr text not null,
  best_season text not null,
  ideal_days text not null,
  starting_price_inr integer not null check (starting_price_inr >= 0),
  summary text not null,
  highlights jsonb not null default '[]'::jsonb,
  local_flavours text not null,
  route_order integer not null default 0,
  itinerary_days jsonb not null default '[]'::jsonb,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists destinations_active_order_idx
  on public.destinations (route_order) where is_active = true;

create table if not exists public.packages (
  id text primary key,
  title text not null,
  badge text not null,
  duration text not null,
  days_count integer not null check (days_count > 0),
  price_per_person_inr integer not null check (price_per_person_inr >= 0),
  original_price_inr integer not null check (original_price_inr >= 0),
  destinations text[] not null,
  route_text text not null,
  category text not null,
  image_url text not null,
  summary text not null,
  inclusions jsonb not null default '[]'::jsonb,
  itinerary jsonb not null default '[]'::jsonb,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists packages_active_sort_idx
  on public.packages (sort_order) where is_active = true;

create table if not exists public.self_drive_vehicles (
  id text primary key,
  name text not null,
  segment text not null,
  transmission text not null check (transmission in ('Manual', 'Automatic')),
  fuel text not null check (fuel in ('Petrol', 'Diesel', 'EV', 'CNG')),
  seats integer not null check (seats > 0),
  rate_per_day_inr integer not null check (rate_per_day_inr > 0),
  km_limit text not null,
  deposit_label text not null,
  hubs text[] not null check (
    hubs <@ array['Bhubaneswar', 'Puri', 'Konark', 'Cuttack']::text[]
    and cardinality(hubs) >= 1
  ),
  image_url text not null,
  best_for text not null,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

create index if not exists self_drive_vehicles_hubs_gin_idx
  on public.self_drive_vehicles using gin (hubs);

create table if not exists public.package_inquiries (
  id bigint generated always as identity primary key,
  reference_code text not null unique,
  package_id text not null references public.packages(id) on delete restrict,
  package_title text not null,
  customer_name text not null,
  customer_phone text not null,
  travelers_count integer not null default 2 check (travelers_count >= 1),
  preferred_start_date date,
  notes text,
  status text not null default 'new' check (status in ('new', 'contacted', 'confirmed', 'archived')),
  created_at timestamptz not null default now()
);

create index if not exists package_inquiries_created_idx on public.package_inquiries (created_at desc);
create index if not exists package_inquiries_pkg_idx on public.package_inquiries (package_id);

create table if not exists public.custom_itineraries (
  id bigint generated always as identity primary key,
  reference_code text not null unique,
  traveler_name text,
  traveler_phone text,
  selected_destinations text[] not null check (cardinality(selected_destinations) >= 1),
  days integer not null check (days between 1 and 30),
  adults integer not null check (adults >= 1),
  children integer not null default 0 check (children >= 0),
  transport_mode text not null check (transport_mode in ('chauffeur', 'self-drive', 'hybrid')),
  pickup_hub text check (pickup_hub is null or pickup_hub in ('Bhubaneswar', 'Puri', 'Konark', 'Cuttack')),
  vehicle_id text references public.self_drive_vehicles(id) on delete set null,
  stay_tier text not null,
  pace text not null,
  notes text,
  estimated_total_inr integer not null check (estimated_total_inr >= 0),
  generated_plan jsonb not null default '[]'::jsonb,
  status text not null default 'new' check (status in ('new', 'whatsapp_sent', 'quoted', 'confirmed', 'archived')),
  created_at timestamptz not null default now()
);

create index if not exists custom_itineraries_created_idx on public.custom_itineraries (created_at desc);
create index if not exists custom_itineraries_vehicle_id_idx on public.custom_itineraries (vehicle_id);

create table if not exists public.self_drive_bookings (
  id bigint generated always as identity primary key,
  reference_code text not null unique,
  vehicle_id text not null references public.self_drive_vehicles(id) on delete restrict,
  vehicle_name text not null,
  pickup_city text not null check (pickup_city in ('Bhubaneswar', 'Puri', 'Konark', 'Cuttack')),
  pickup_landmark text not null,
  drop_city text not null check (drop_city in ('Bhubaneswar', 'Puri', 'Konark', 'Cuttack')),
  pickup_date date not null,
  return_date date not null check (return_date >= pickup_date),
  rental_days integer not null check (rental_days >= 1),
  estimated_total_inr integer not null check (estimated_total_inr >= 0),
  customer_name text not null,
  customer_phone text not null,
  kyc_storage_path text,
  status text not null default 'hold' check (status in ('hold', 'kyc_verified', 'confirmed', 'completed', 'cancelled')),
  created_at timestamptz not null default now()
);

create index if not exists self_drive_bookings_created_idx on public.self_drive_bookings (created_at desc);
create index if not exists self_drive_bookings_vehicle_idx on public.self_drive_bookings (vehicle_id);

create table if not exists public.contact_inquiries (
  id bigint generated always as identity primary key,
  reference_code text not null unique,
  full_name text not null,
  phone text not null,
  service_type text not null,
  preferred_start_date date,
  message text,
  source text not null default 'website',
  status text not null default 'new' check (status in ('new', 'contacted', 'closed')),
  created_at timestamptz not null default now()
);

create index if not exists contact_inquiries_created_idx on public.contact_inquiries (created_at desc);

grant usage on schema public to anon, authenticated;
grant select on public.destinations to anon, authenticated;
grant select on public.packages to anon, authenticated;
grant select on public.self_drive_vehicles to anon, authenticated;
grant insert on public.package_inquiries to anon, authenticated;
grant insert on public.custom_itineraries to anon, authenticated;
grant insert on public.self_drive_bookings to anon, authenticated;
grant insert on public.contact_inquiries to anon, authenticated;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;

alter table public.destinations enable row level security;
alter table public.packages enable row level security;
alter table public.self_drive_vehicles enable row level security;
alter table public.package_inquiries enable row level security;
alter table public.custom_itineraries enable row level security;
alter table public.self_drive_bookings enable row level security;
alter table public.contact_inquiries enable row level security;

create policy "Public read active destinations" on public.destinations for select to anon, authenticated using (is_active = true);
create policy "Public read active packages" on public.packages for select to anon, authenticated using (is_active = true);
create policy "Public read active self-drive vehicles" on public.self_drive_vehicles for select to anon, authenticated using (is_active = true);

create policy "Public submit package inquiry" on public.package_inquiries for insert to anon, authenticated
  with check (char_length(trim(customer_name)) >= 2 and char_length(trim(customer_phone)) >= 7 and char_length(trim(reference_code)) >= 6);

create policy "Public submit custom itinerary" on public.custom_itineraries for insert to anon, authenticated
  with check (cardinality(selected_destinations) >= 1 and char_length(trim(reference_code)) >= 6);

create policy "Public submit self-drive booking" on public.self_drive_bookings for insert to anon, authenticated
  with check (
    char_length(trim(customer_name)) >= 2
    and char_length(trim(customer_phone)) >= 7
    and pickup_city in ('Bhubaneswar', 'Puri', 'Konark', 'Cuttack')
    and drop_city in ('Bhubaneswar', 'Puri', 'Konark', 'Cuttack')
  );

create policy "Public submit contact inquiry" on public.contact_inquiries for insert to anon, authenticated
  with check (char_length(trim(full_name)) >= 2 and char_length(trim(phone)) >= 7);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values
  ('raahtrips-media', 'raahtrips-media', true, 10485760, array['image/jpeg', 'image/png', 'image/webp']),
  ('raahtrips-kyc', 'raahtrips-kyc', false, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'application/pdf'])
on conflict (id) do nothing;

create policy "Public read raahtrips media" on storage.objects for select to anon, authenticated using (bucket_id = 'raahtrips-media');
create policy "Public upload booking KYC document" on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'raahtrips-kyc' and name like 'bookings/%');
