// Raahtrips.com — Supabase Backend Storage Client (Postgres + Storage Buckets)
// Uses public publishable key only; write-only RLS protects customer PII & KYC files.

(function () {
  "use strict";

  const SUPABASE_URL = "https://zbdfcgbvggzrfiposhgm.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_SrcPnfevozqZ9vx2sLttyA_ZYx1ul7R";

  let client = null;
  function getClient() {
    if (!client && window.supabase && typeof window.supabase.createClient === "function") {
      client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
    }
    return client;
  }

  function makeRef(prefix) {
    const rand = Math.floor(1000 + Math.random() * 9000);
    const tail = Date.now().toString(36).slice(-4).toUpperCase();
    return `${prefix}-${tail}${rand}`;
  }

  function sanitizeFilename(name) {
    return String(name || "document")
      .toLowerCase()
      .replace(/[^a-z0-9._-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "kyc-doc";
  }

  async function fetchLiveCatalog() {
    const db = getClient();
    if (!db) return null;

    const [destRes, pkgRes, fleetRes] = await Promise.all([
      db
        .from("destinations")
        .select(
          "id,name,subtitle,region,category,self_drive_hub,image_url,distance_from_bbsr,best_season,ideal_days,starting_price_inr,summary,highlights,local_flavours,route_order,itinerary_days"
        )
        .eq("is_active", true)
        .order("route_order", { ascending: true }),
      db
        .from("packages")
        .select(
          "id,title,badge,duration,days_count,price_per_person_inr,original_price_inr,destinations,route_text,category,image_url,summary,inclusions,itinerary"
        )
        .eq("is_active", true)
        .order("sort_order", { ascending: true }),
      db
        .from("self_drive_vehicles")
        .select(
          "id,name,segment,transmission,fuel,seats,rate_per_day_inr,km_limit,deposit_label,hubs,image_url,best_for"
        )
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
    ]);

    if (destRes.error || pkgRes.error || fleetRes.error) {
      return null;
    }

    return {
      destinations: (destRes.data || []).map((d) => ({
        id: d.id,
        name: d.name,
        subtitle: d.subtitle,
        region: d.region,
        category: d.category,
        selfDriveHub: Boolean(d.self_drive_hub),
        image: d.image_url,
        distanceFromBbsr: d.distance_from_bbsr,
        bestSeason: d.best_season,
        idealDays: d.ideal_days,
        startingPrice: d.starting_price_inr,
        summary: d.summary,
        highlights: Array.isArray(d.highlights) ? d.highlights : [],
        localFlavours: d.local_flavours,
        routeOrder: d.route_order,
        itineraryDays: Array.isArray(d.itinerary_days) ? d.itinerary_days : []
      })),
      packages: (pkgRes.data || []).map((p) => ({
        id: p.id,
        title: p.title,
        badge: p.badge,
        duration: p.duration,
        daysCount: p.days_count,
        pricePerPerson: p.price_per_person_inr,
        originalPrice: p.original_price_inr,
        destinations: Array.isArray(p.destinations) ? p.destinations : [],
        routeText: p.route_text,
        category: p.category,
        image: p.image_url,
        summary: p.summary,
        inclusions: Array.isArray(p.inclusions) ? p.inclusions : [],
        itinerary: Array.isArray(p.itinerary) ? p.itinerary : []
      })),
      selfDriveFleet: (fleetRes.data || []).map((v) => ({
        id: v.id,
        name: v.name,
        segment: v.segment,
        transmission: v.transmission,
        fuel: v.fuel,
        seats: v.seats,
        ratePerDay: v.rate_per_day_inr,
        kmLimit: v.km_limit,
        deposit: v.deposit_label,
        hubs: Array.isArray(v.hubs) ? v.hubs : [],
        image: v.image_url,
        bestFor: v.best_for
      }))
    };
  }

  async function uploadKycDocument(file, refCode) {
    const db = getClient();
    if (!db || !file) return { path: null, error: null };
    if (file.size > 5 * 1024 * 1024) {
      return { path: null, error: new Error("KYC document must be 5 MB or smaller.") };
    }
    const uid =
      window.crypto && typeof window.crypto.randomUUID === "function"
        ? window.crypto.randomUUID()
        : String(Date.now());
    const path = `bookings/${refCode}/${uid}-${sanitizeFilename(file.name)}`;
    const { error } = await db.storage.from("raahtrips-kyc").upload(path, file, {
      upsert: false,
      contentType: file.type || "application/octet-stream"
    });
    if (error) return { path: null, error };
    return { path, error: null };
  }

  async function saveCustomItinerary(payload) {
    const reference_code = makeRef("RAAH-ITN");
    const db = getClient();
    if (!db) {
      return { ok: false, referenceCode: reference_code, offline: true };
    }

    const { error } = await db.from("custom_itineraries").insert({
      reference_code,
      traveler_name: payload.travelerName || null,
      traveler_phone: payload.travelerPhone || null,
      selected_destinations: payload.selectedDests,
      days: payload.days,
      adults: payload.adults,
      children: payload.children,
      transport_mode: payload.mode,
      pickup_hub: payload.mode === "chauffeur" ? null : payload.pickupHub,
      vehicle_id: payload.mode === "chauffeur" ? null : payload.vehicleId,
      stay_tier: payload.stayTier,
      pace: payload.pace,
      notes: payload.notes || null,
      estimated_total_inr: payload.estimatedTotal,
      generated_plan: payload.generatedPlan,
      status: payload.status || "new"
    });

    if (error) {
      return { ok: false, referenceCode: reference_code, error };
    }
    return { ok: true, referenceCode: reference_code };
  }

  async function savePackageInquiry(payload) {
    const reference_code = makeRef("RAAH-PKG");
    const db = getClient();
    if (!db) {
      return { ok: false, referenceCode: reference_code, offline: true };
    }

    const { error } = await db.from("package_inquiries").insert({
      reference_code,
      package_id: payload.packageId,
      package_title: payload.packageTitle,
      customer_name: payload.customerName,
      customer_phone: payload.customerPhone,
      travelers_count: payload.travelersCount || 2,
      preferred_start_date: payload.preferredStartDate || null,
      notes: payload.notes || null
    });

    if (error) {
      return { ok: false, referenceCode: reference_code, error };
    }
    return { ok: true, referenceCode: reference_code };
  }

  async function saveSelfDriveBooking(payload, kycFile) {
    const reference_code = makeRef("RAAH-SD");
    const db = getClient();
    if (!db) {
      return { ok: false, referenceCode: reference_code, offline: true };
    }

    let kycStoragePath = null;
    if (kycFile) {
      const uploadRes = await uploadKycDocument(kycFile, reference_code);
      if (uploadRes.error) {
        return { ok: false, referenceCode: reference_code, error: uploadRes.error };
      }
      kycStoragePath = uploadRes.path;
    }

    const { error } = await db.from("self_drive_bookings").insert({
      reference_code,
      vehicle_id: payload.vehicleId,
      vehicle_name: payload.vehicleName,
      pickup_city: payload.pickupCity,
      pickup_landmark: payload.pickupLandmark,
      drop_city: payload.dropCity,
      pickup_date: payload.pickupDate,
      return_date: payload.returnDate,
      rental_days: payload.rentalDays,
      estimated_total_inr: payload.estimatedTotal,
      customer_name: payload.customerName,
      customer_phone: payload.customerPhone,
      kyc_storage_path: kycStoragePath
    });

    if (error) {
      return { ok: false, referenceCode: reference_code, error };
    }
    return { ok: true, referenceCode: reference_code, kycUploaded: Boolean(kycStoragePath) };
  }

  async function saveContactInquiry(payload) {
    const reference_code = makeRef("RAAH-INQ");
    const db = getClient();
    if (!db) {
      return { ok: false, referenceCode: reference_code, offline: true };
    }

    const { error } = await db.from("contact_inquiries").insert({
      reference_code,
      full_name: payload.fullName,
      phone: payload.phone,
      service_type: payload.serviceType,
      preferred_start_date: payload.preferredStartDate || null,
      message: payload.message || null,
      source: "website"
    });

    if (error) {
      return { ok: false, referenceCode: reference_code, error };
    }
    return { ok: true, referenceCode: reference_code };
  }

  window.RAAH_BACKEND = {
    url: SUPABASE_URL,
    isAvailable: () => Boolean(getClient()),
    fetchLiveCatalog,
    savePackageInquiry,
    saveCustomItinerary,
    saveSelfDriveBooking,
    saveContactInquiry
  };
})();
