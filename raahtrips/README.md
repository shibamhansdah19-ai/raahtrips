# Raahtrips.com — Odisha Travel Agency, Self-Drive & Dedicated Supabase Backend

Complete responsive website (`Desktop`, `Tablet`, `Mobile`) for **Raahtrips.com** (*Premium DMC of Odisha* — Sundarpada, Bhubaneswar), connected to a dedicated Supabase project (`raahtrips-com`) created in your `raahtrips.com` organization.

## Dedicated Supabase Project & MCP
- **Project Name:** `raahtrips-com`
- **Project Ref:** `zbdfcgbvggzrfiposhgm`
- **Organization:** `raahtrips.com` (`iacsxvmodmkciuplxwzj`)
- **Region:** `ap-south-1` (Mumbai, India)
- **API URL:** `https://zbdfcgbvggzrfiposhgm.supabase.co`
- **MCP Endpoint:** `.mcp.json` (`https://mcp.supabase.com/mcp?project_ref=zbdfcgbvggzrfiposhgm`)

### Database Tables (`public` schema, RLS enabled)
1. `destinations` — 7 Odisha destinations (`Koraput`, `Puri`, `Konark`, `Cuttack`, `Bhubaneswar`, `Mayurbhanj`, `Daringbadi`), public read-only (`SELECT`).
2. `packages` — 6 curated Odisha tour packages, public read-only (`SELECT`).
3. `self_drive_vehicles` — 6 self-drive vehicles strictly scoped to `Bhubaneswar`, `Puri`, `Konark`, and `Cuttack`, public read-only (`SELECT`).
4. `package_inquiries` — Saves customer tour package booking & callback inquiries (`INSERT`-only from browser).
5. `custom_itineraries` — Saves customer-built day-by-day Odisha plans & cost estimates (`INSERT`-only from browser).
6. `self_drive_bookings` — Saves self-drive vehicle reservations with DB-enforced 4-hub check (`INSERT`-only from browser).
7. `contact_inquiries` — Saves general contact form callback requests (`INSERT`-only from browser).

### Storage Buckets (`storage.buckets`)
- `raahtrips-media` (`public`) — Destination, tour, and fleet imagery assets.
- `raahtrips-kyc` (`private`) — Customer Driving Licence / Aadhaar uploads attached during Self-Drive bookings (`INSERT`-only under `bookings/` prefix; accessible only in Supabase Dashboard / via MCP / signed URLs).
