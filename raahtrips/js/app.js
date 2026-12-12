// Raahtrips.com — Interactive Odisha Travel, Self-Drive & Custom Itinerary Engine

(function () {
  "use strict";

  const DATA = window.RAAH_DATA;
  if (!DATA) return;

  const state = {
    destFilter: "all",
    pkgFilter: "all",
    sdPickupCity: "Bhubaneswar",
    sdDropCity: "Same Hub",
    sdDays: 3,
    builder: {
      selectedDests: ["bhubaneswar", "konark", "puri", "daringbadi"],
      days: 5,
      adults: 2,
      children: 0,
      mode: "chauffeur",
      pickupHub: "Bhubaneswar",
      vehicleId: "sd-nexon",
      stayTier: "boutique",
      pace: "balanced",
      generatedPlan: [],
      estimatedTotal: 0
    }
  };

  // ---------- Helpers ----------
  const formatINR = (num) => "₹" + Math.round(num).toLocaleString("en-IN");

  const escapeHTML = (str) =>
    String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  let toastTimer = null;
  function showToast(msg) {
    const toast = document.getElementById("toastBanner");
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add("hidden"), 3200);
  }

  function makeWhatsAppURL(message) {
    return `https://wa.me/${DATA.agency.phoneRaw}?text=${encodeURIComponent(message)}`;
  }

  function getDestById(id) {
    return DATA.destinations.find((d) => d.id === id);
  }

  // ---------- Navigation, ScrollSpy & Mobile Drawer ----------
  function initNavigation() {
    const header = document.getElementById("siteHeader");
    const floatingWa = document.querySelector(".floating-whatsapp");
    const menuBtn = document.getElementById("mobileMenuBtn");
    const drawer = document.getElementById("mobileDrawer");
    const drawerClose = document.getElementById("drawerCloseBtn");
    const backdrop = document.getElementById("mobileDrawerBackdrop");
    const navLinks = Array.from(document.querySelectorAll(".desktop-nav .nav-link"));
    const drawerLinks = Array.from(document.querySelectorAll(".drawer-link"));

    const toggleDrawer = (open) => {
      if (!drawer || !menuBtn) return;
      drawer.classList.toggle("open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      menuBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    };

    menuBtn?.addEventListener("click", () => toggleDrawer(true));
    drawerClose?.addEventListener("click", () => toggleDrawer(false));
    backdrop?.addEventListener("click", () => toggleDrawer(false));
    drawerLinks.forEach((link) => {
      link.addEventListener("click", () => toggleDrawer(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        toggleDrawer(false);
        closeModal();
      }
    });

    const sectionIds = ["home", "destinations", "packages", "self-drive", "itinerary", "about", "contact"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    function onScroll() {
      if (header) {
        header.classList.toggle("scrolled", window.scrollY > 36);
      }
      if (floatingWa) {
        floatingWa.classList.toggle("visible", window.scrollY > 280);
      }

      const scrollPos = window.scrollY + 140;
      let currentId = "home";
      for (const sec of sections) {
        if (sec.offsetTop <= scrollPos) {
          currentId = sec.id;
        }
      }

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.dataset.section === currentId);
      });
      drawerLinks.forEach((link) => {
        const hrefId = link.getAttribute("href")?.replace("#", "");
        link.classList.toggle("active", hrefId === currentId);
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // ---------- Modal System ----------
  function openModal(htmlContent) {
    const overlay = document.getElementById("detailModal");
    const body = document.getElementById("modalBody");
    if (!overlay || !body) return;
    body.innerHTML = htmlContent;
    overlay.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    const overlay = document.getElementById("detailModal");
    if (!overlay || overlay.classList.contains("hidden")) return;
    overlay.classList.add("hidden");
    document.body.style.overflow = "";
  }

  function initModal() {
    document.getElementById("modalCloseBtn")?.addEventListener("click", closeModal);
    document.getElementById("modalBackdrop")?.addEventListener("click", closeModal);
  }

  // ---------- 7 Destinations Renderer ----------
  function renderDestinations() {
    const grid = document.getElementById("destinationsGrid");
    if (!grid) return;

    grid.classList.toggle("is-all-view", state.destFilter === "all");

    const list = DATA.destinations.filter((dest) => {
      if (state.destFilter === "all") return true;
      if (state.destFilter === "coast") return dest.id === "puri" || dest.id === "konark";
      return dest.category === state.destFilter;
    });

    grid.innerHTML = list
      .map((dest) => {
        const isInPlan = state.builder.selectedDests.includes(dest.id);
        const sdBadge = dest.selfDriveHub
          ? `<span class="badge-chip badge-sd-yes">Self-Drive Hub</span>`
          : `<span class="badge-chip badge-sd-no">Chauffeur / Round-Trip</span>`;

        return `
          <article class="dest-card">
            <div class="dest-media">
              <img src="${escapeHTML(dest.image)}" alt="${escapeHTML(dest.name)} Odisha travel view" loading="lazy" />
              <div class="dest-badge-row">
                <span class="badge-chip badge-region">${escapeHTML(dest.region)}</span>
                ${sdBadge}
              </div>
            </div>
            <div class="dest-body">
              <div class="dest-head">
                <h3>${escapeHTML(dest.name)}</h3>
                <span class="dest-dist">${escapeHTML(dest.distanceFromBbsr)}</span>
              </div>
              <p class="dest-subtitle">${escapeHTML(dest.subtitle)} • ${escapeHTML(dest.idealDays)}</p>
              <p class="dest-summary">${escapeHTML(dest.summary)}</p>
              <div class="dest-tags">
                ${dest.highlights
                  .slice(0, 3)
                  .map((h) => `<span class="dest-tag-pill">${escapeHTML(h)}</span>`)
                  .join("")}
              </div>
              <div class="dest-actions">
                <button type="button" class="btn btn-glass btn-sm" data-view-dest="${dest.id}">Explore Spot</button>
                <button type="button" class="btn ${isInPlan ? "btn-outline-gold" : "btn-primary"} btn-sm" data-toggle-plan="${dest.id}">
                  ${isInPlan ? "✓ In Itinerary" : "+ Add to Plan"}
                </button>
              </div>
            </div>
          </article>
        `;
      })
      .join("");
  }

  function openDestinationModal(destId) {
    const dest = getDestById(destId);
    if (!dest) return;

    const hubNote = dest.selfDriveHub
      ? `<p class="builder-inline-notice"><strong>Self-Drive Verified Town:</strong> Direct vehicle pickup &amp; drop available in ${escapeHTML(dest.name)} through our local fleet desk.</p>`
      : `<p class="builder-inline-notice"><strong>Transport Advisory:</strong> Dedicated private chauffeur packages available. Self-drive pickups operate from Bhubaneswar, Puri, Konark &amp; Cuttack only (round-trip self-drive allowed).</p>`;

    openModal(`
      <img src="${escapeHTML(dest.image)}" alt="${escapeHTML(dest.name)}" class="modal-hero-img" />
      <span class="section-tag">${escapeHTML(dest.region)} • Best Time: ${escapeHTML(dest.bestSeason)}</span>
      <h2 id="modalTitle" class="section-title">${escapeHTML(dest.name)} — <span class="text-crimson">${escapeHTML(dest.subtitle)}</span></h2>
      <p class="section-subcopy">${escapeHTML(dest.summary)}</p>
      ${hubNote}
      <h4 style="margin:18px 0 6px; color:#d4b678;">Must-Visit Landmarks &amp; Experiences</h4>
      <ul class="modal-list">
        ${dest.highlights.map((item) => `<li>${escapeHTML(item)}</li>`).join("")}
      </ul>
      <p style="font-size:0.88rem; color:#b8b8c2;"><strong>Local Culinary &amp; Craft Notes:</strong> ${escapeHTML(dest.localFlavours)}</p>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary" data-modal-add-dest="${dest.id}">Add ${escapeHTML(dest.name)} to Custom Itinerary</button>
        <a href="#packages" class="btn btn-glass" data-modal-close-jump="#packages">View Odisha Packages</a>
      </div>
    `);
  }

  function initDestinations() {
    document.getElementById("destinationFilters")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-filter]");
      if (!btn) return;
      state.destFilter = btn.dataset.filter;
      document
        .querySelectorAll("#destinationFilters .filter-pill")
        .forEach((p) => p.classList.toggle("active", p === btn));
      renderDestinations();
    });

    document.getElementById("destinationsGrid")?.addEventListener("click", (e) => {
      const viewBtn = e.target.closest("[data-view-dest]");
      if (viewBtn) {
        openDestinationModal(viewBtn.dataset.viewDest);
        return;
      }

      const planBtn = e.target.closest("[data-toggle-plan]");
      if (planBtn) {
        toggleBuilderDestination(planBtn.dataset.togglePlan, true);
      }
    });

    document.querySelectorAll("[data-open-dest]").forEach((link) => {
      link.addEventListener("click", () => {
        openDestinationModal(link.dataset.openDest);
      });
    });

    renderDestinations();
  }

  // ---------- Packages Renderer & Modal ----------
  function renderPackages() {
    const grid = document.getElementById("packagesGrid");
    if (!grid) return;

    const filtered = DATA.packages.filter((pkg) => {
      if (state.pkgFilter === "all") return true;
      if (state.pkgFilter === "coastal") {
        return pkg.id === "pkg-golden-triangle" || pkg.id === "pkg-silver-coast";
      }
      if (state.pkgFilter === "highlands") {
        return (
          pkg.id === "pkg-daringbadi-escape" ||
          pkg.id === "pkg-koraput-highlands" ||
          pkg.id === "pkg-similipal-mayurbhanj"
        );
      }
      if (state.pkgFilter === "grand") {
        return pkg.id === "pkg-grand-odisha";
      }
      return true;
    });

    grid.innerHTML = filtered
      .map(
        (pkg) => `
      <article class="pkg-card">
        <div class="pkg-media">
          <img src="${escapeHTML(pkg.image)}" alt="${escapeHTML(pkg.title)}" loading="lazy" />
          <span class="pkg-badge">${escapeHTML(pkg.badge)}</span>
          <span class="pkg-duration-pill">${escapeHTML(pkg.duration)}</span>
        </div>
        <div class="pkg-body">
          <div class="pkg-route">${escapeHTML(pkg.routeText)}</div>
          <h3>${escapeHTML(pkg.title)}</h3>
          <p class="pkg-desc">${escapeHTML(pkg.summary)}</p>
          <ul class="pkg-inclusions">
            ${pkg.inclusions.slice(0, 4).map((inc) => `<li>${escapeHTML(inc)}</li>`).join("")}
          </ul>
          <div class="pkg-footer">
            <div class="pkg-price">
              <small>Starting Per Person</small>
              <strong>${formatINR(pkg.pricePerPerson)}</strong>
              <span class="old-price">${formatINR(pkg.originalPrice)}</span>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-view-pkg="${pkg.id}">View Plan</button>
          </div>
        </div>
      </article>
    `
      )
      .join("");
  }

  function openPackageModal(pkgId) {
    const pkg = DATA.packages.find((p) => p.id === pkgId);
    if (!pkg) return;

    const waMsg = `Hi Raahtrips! I'm interested in "${pkg.title}" (${pkg.duration} • Starting ${formatINR(pkg.pricePerPerson)}/person). Please share availability & details.`;

    openModal(`
      <img src="${escapeHTML(pkg.image)}" alt="${escapeHTML(pkg.title)}" class="modal-hero-img" />
      <span class="section-tag">${escapeHTML(pkg.badge)} • ${escapeHTML(pkg.duration)}</span>
      <h2 id="modalTitle" class="section-title">${escapeHTML(pkg.title)}</h2>
      <p style="color:#d4b678; font-weight:600; margin:0 0 10px;">Route: ${escapeHTML(pkg.routeText)}</p>
      <p class="section-subcopy">${escapeHTML(pkg.summary)}</p>

      <h4 style="margin:18px 0 10px; color:#fff;">Sample Day-by-Day Plan</h4>
      <div style="display:grid; gap:10px; margin-bottom:18px;">
        ${pkg.itinerary
          .map(
            (day) => `
          <div class="day-plan-item">
            <div class="day-plan-head">
              <strong>${escapeHTML(day.day)}: ${escapeHTML(day.title)}</strong>
            </div>
            <p>${escapeHTML(day.detail)}</p>
          </div>
        `
          )
          .join("")}
      </div>

      <h4 style="margin:14px 0 6px; color:#d4b678;">Package Inclusions</h4>
      <ul class="modal-list">
        ${pkg.inclusions.map((inc) => `<li>${escapeHTML(inc)}</li>`).join("")}
      </ul>

      <form class="modal-sd-form" id="pkgInquiryForm">
        <h4 style="margin:0 0 10px; color:#fff;">Book or Request Custom Callback for This Package</h4>
        <div class="controls-two-col">
          <div class="calc-field">
            <label for="pkgCustomerName">Your Name *</label>
            <input type="text" id="pkgCustomerName" required minlength="2" placeholder="Full name" />
          </div>
          <div class="calc-field">
            <label for="pkgCustomerPhone">Phone / WhatsApp *</label>
            <input type="tel" id="pkgCustomerPhone" required minlength="7" placeholder="+91 98XXX XXXXX" />
          </div>
        </div>
        <div class="controls-two-col mt-12">
          <div class="calc-field">
            <label for="pkgTravelers">Travelers</label>
            <input type="number" id="pkgTravelers" min="1" max="40" value="2" />
          </div>
          <div class="calc-field">
            <label for="pkgStartDate">Preferred Start Date</label>
            <input type="date" id="pkgStartDate" />
          </div>
        </div>
        <div class="calc-field mt-12">
          <label for="pkgNotes">Notes / Hotel Preference (optional)</label>
          <input type="text" id="pkgNotes" placeholder="e.g., Pickup from BBI Airport, 4-star beachfront in Puri" />
        </div>
        <div class="modal-actions">
          <button
            type="submit"
            class="btn btn-primary"
            id="pkgSaveBtn"
            data-pkg-id="${escapeHTML(pkg.id)}"
            data-pkg-title="${escapeHTML(pkg.title)}"
          >
            Submit Package Inquiry
          </button>
          <a href="${makeWhatsAppURL(waMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn-glass">
            Enquire on WhatsApp (${formatINR(pkg.pricePerPerson)}/person)
          </a>
          <button type="button" class="btn btn-outline-subtle" data-load-pkg-builder="${pkg.id}">
            Customize in Itinerary Maker
          </button>
        </div>
      </form>
      <div id="pkgModalConfirmBox" class="builder-confirmation hidden" role="status" aria-live="polite"></div>
    `);
  }

  function initPackages() {
    document.getElementById("packageFilters")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-pkg-filter]");
      if (!btn) return;
      state.pkgFilter = btn.dataset.pkgFilter;
      document
        .querySelectorAll("#packageFilters .filter-pill")
        .forEach((p) => p.classList.toggle("active", p === btn));
      renderPackages();
    });

    document.getElementById("packagesGrid")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-view-pkg]");
      if (btn) openPackageModal(btn.dataset.viewPkg);
    });

    renderPackages();
  }

  // ---------- Self-Drive Fleet & 4-Hub Calculator ----------
  function updatePickupLandmarks() {
    const pointSelect = document.getElementById("sdPickupPoint");
    if (!pointSelect) return;

    const city = state.sdPickupCity === "All" ? "Bhubaneswar" : state.sdPickupCity;
    const points = DATA.hubPoints[city] || DATA.hubPoints.Bhubaneswar;
    pointSelect.innerHTML = points
      .map((pt) => `<option value="${escapeHTML(pt)}">${escapeHTML(pt)}</option>`)
      .join("");
  }

  function calculateSelfDriveDays() {
    const startInput = document.getElementById("sdStartDate");
    const endInput = document.getElementById("sdEndDate");
    const display = document.getElementById("sdDaysDisplay");
    if (!startInput || !endInput || !display) return;

    const sDate = new Date(startInput.value);
    const eDate = new Date(endInput.value);
    if (!isNaN(sDate.getTime()) && !isNaN(eDate.getTime())) {
      const diff = Math.round((eDate - sDate) / (1000 * 60 * 60 * 24));
      state.sdDays = Math.max(1, diff);
    } else {
      state.sdDays = 3;
    }
    display.textContent = `${state.sdDays} ${state.sdDays === 1 ? "Day" : "Days"}`;
  }

  function renderSelfDriveFleet() {
    const grid = document.getElementById("fleetGrid");
    if (!grid) return;

    const filtered = DATA.selfDriveFleet.filter((car) => {
      if (state.sdPickupCity === "All") return true;
      return car.hubs.includes(state.sdPickupCity);
    });

    const discountMultiplier = state.sdDays >= 5 ? 0.92 : 1;

    grid.innerHTML = filtered
      .map((car) => {
        const estimatedTotal = Math.round(car.ratePerDay * state.sdDays * discountMultiplier);
        return `
        <article class="fleet-card">
          <div class="fleet-top">
            <div>
              <span class="fleet-segment">${escapeHTML(car.segment)}</span>
              <h3>${escapeHTML(car.name)}</h3>
            </div>
            <div class="fleet-rate">
              <strong>${formatINR(car.ratePerDay)}</strong>
              <span>per day</span>
            </div>
          </div>

          <div class="fleet-specs">
            <span class="spec-pill">${escapeHTML(car.transmission)}</span>
            <span class="spec-pill">${escapeHTML(car.fuel)}</span>
            <span class="spec-pill">${car.seats} Seater</span>
            <span class="spec-pill">${escapeHTML(car.kmLimit)}</span>
          </div>

          <p class="fleet-bestfor">${escapeHTML(car.bestFor)}</p>
          <div class="fleet-hubs">Available in: ${escapeHTML(car.hubs.join(" • "))}</div>

          <div class="fleet-footer">
            <div class="fleet-total">
              <small>${state.sdDays}-Day Est.${state.sdDays >= 5 ? " (8% Off)" : ""}</small>
              <strong>${formatINR(estimatedTotal)}</strong>
            </div>
            <button type="button" class="btn btn-primary btn-sm" data-book-car="${car.id}">
              Reserve Vehicle
            </button>
          </div>
        </article>
      `;
      })
      .join("");
  }

  function openSelfDriveModal(carId) {
    const car = DATA.selfDriveFleet.find((c) => c.id === carId);
    if (!car) return;

    const pickupCity = state.sdPickupCity === "All" ? car.hubs[0] : state.sdPickupCity;
    const pickupPoint = document.getElementById("sdPickupPoint")?.value || DATA.hubPoints[pickupCity][0];
    const dropCity = state.sdDropCity === "Same Hub" ? pickupCity : state.sdDropCity;
    const startDate = document.getElementById("sdStartDate")?.value || "Flexible";
    const endDate = document.getElementById("sdEndDate")?.value || "Flexible";
    const discountMultiplier = state.sdDays >= 5 ? 0.92 : 1;
    const estRent = Math.round(car.ratePerDay * state.sdDays * discountMultiplier);

    const waMsg = `Hi Raahtrips! I want to reserve a self-drive ${car.name} (${car.transmission} / ${car.fuel}).\n• Pickup Town: ${pickupCity} (${pickupPoint})\n• Return Town: ${dropCity}\n• Dates: ${startDate} to ${endDate} (${state.sdDays} days)\n• Estimated Rental: ${formatINR(estRent)}`;

    openModal(`
      <span class="section-tag tag-gold">Self-Drive Hub Booking • Verified Fleet</span>
      <h2 id="modalTitle" class="section-title">${escapeHTML(car.name)}</h2>
      <p class="section-subcopy">${escapeHTML(car.segment)} • ${escapeHTML(car.transmission)} • ${escapeHTML(car.fuel)} • ${car.seats} Seater</p>

      <div style="margin:18px 0; padding:16px; border-radius:14px; background:#0b0b0e; border:1px solid rgba(255,255,255,0.1); display:grid; gap:8px; font-size:0.9rem;">
        <div><strong>Pickup Hub:</strong> ${escapeHTML(pickupCity)} — ${escapeHTML(pickupPoint)}</div>
        <div><strong>Return Hub:</strong> ${escapeHTML(dropCity)}</div>
        <div><strong>Dates &amp; Duration:</strong> ${escapeHTML(startDate)} → ${escapeHTML(endDate)} (${state.sdDays} days)</div>
        <div><strong>Kilometer Plan:</strong> ${escapeHTML(car.kmLimit)}</div>
        <div><strong>Refundable Security Deposit:</strong> ${escapeHTML(car.deposit)}</div>
        <div style="color:#d4b678; font-size:1.05rem;"><strong>Estimated Rental Total: ${formatINR(estRent)}</strong></div>
      </div>

      <h4 style="margin:12px 0 6px; color:#d4b678;">Mandatory Documents at Handover</h4>
      <ul class="modal-list">
        <li>Original valid Indian Driving Licence (LMV / Two-Wheeler as applicable)</li>
        <li>Original Aadhaar Card / Passport for instant digital KYC</li>
        <li>Minimum driver age 21+ years; Fastag &amp; standard vehicle insurance included</li>
      </ul>

      <form class="modal-sd-form" id="sdBookingForm">
        <div class="controls-two-col">
          <div class="calc-field">
            <label for="sdCustomerName">Your Name *</label>
            <input type="text" id="sdCustomerName" required minlength="2" placeholder="Full name" />
          </div>
          <div class="calc-field">
            <label for="sdCustomerPhone">Phone / WhatsApp *</label>
            <input type="tel" id="sdCustomerPhone" required minlength="7" placeholder="+91 98XXX XXXXX" />
          </div>
        </div>
        <div class="calc-field mt-12">
          <label for="sdKycFile">Optional: Upload Driving Licence / Aadhaar (Max 5 MB • Stored Privately)</label>
          <input type="file" id="sdKycFile" accept=".jpg,.jpeg,.png,.webp,.pdf" />
        </div>
        <div class="modal-actions">
          <button
            type="submit"
            class="btn btn-primary"
            id="sdSaveHoldBtn"
            data-sd-vehicle-id="${escapeHTML(car.id)}"
            data-sd-vehicle-name="${escapeHTML(car.name)}"
            data-sd-pickup-city="${escapeHTML(pickupCity)}"
            data-sd-pickup-point="${escapeHTML(pickupPoint)}"
            data-sd-drop-city="${escapeHTML(dropCity)}"
            data-sd-start-date="${escapeHTML(startDate)}"
            data-sd-end-date="${escapeHTML(endDate)}"
            data-sd-days="${state.sdDays}"
            data-sd-total="${estRent}"
          >
            Save Booking Hold
          </button>
          <a href="${makeWhatsAppURL(waMsg)}" target="_blank" rel="noopener noreferrer" class="btn btn-glass">
            Confirm via WhatsApp (+91 97776 18819)
          </a>
        </div>
      </form>
      <div id="sdModalHoldBox" class="builder-confirmation hidden" role="status" aria-live="polite"></div>
    `);
  }

  function initSelfDrive() {
    const startInput = document.getElementById("sdStartDate");
    const endInput = document.getElementById("sdEndDate");
    const pickupCitySel = document.getElementById("sdPickupCity");
    const dropCitySel = document.getElementById("sdDropCity");

    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const returnDay = new Date();
    returnDay.setDate(returnDay.getDate() + 4);

    if (startInput) startInput.value = tomorrow.toISOString().split("T")[0];
    if (endInput) endInput.value = returnDay.toISOString().split("T")[0];

    pickupCitySel?.addEventListener("change", (e) => {
      state.sdPickupCity = e.target.value;
      updatePickupLandmarks();
      renderSelfDriveFleet();
    });

    dropCitySel?.addEventListener("change", (e) => {
      state.sdDropCity = e.target.value;
    });

    startInput?.addEventListener("change", () => {
      calculateSelfDriveDays();
      renderSelfDriveFleet();
    });
    endInput?.addEventListener("change", () => {
      calculateSelfDriveDays();
      renderSelfDriveFleet();
    });

    document.getElementById("fleetGrid")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-book-car]");
      if (btn) openSelfDriveModal(btn.dataset.bookCar);
    });

    updatePickupLandmarks();
    calculateSelfDriveDays();
    renderSelfDriveFleet();
  }

  // ---------- Custom Odisha Itinerary Builder ----------
  function toggleBuilderDestination(destId, announce) {
    const list = state.builder.selectedDests;
    const idx = list.indexOf(destId);
    if (idx >= 0) {
      if (list.length === 1) {
        showToast("Keep at least 1 Odisha destination selected.");
        return;
      }
      list.splice(idx, 1);
    } else {
      list.push(destId);
    }
    renderBuilderChips();
    renderDestinations();
    generateCustomItinerary();

    if (announce) {
      const dest = getDestById(destId);
      const added = state.builder.selectedDests.includes(destId);
      showToast(
        added
          ? `${dest?.name} added to your Custom Itinerary.`
          : `${dest?.name} removed from Custom Itinerary.`
      );
    }
  }

  function renderBuilderChips() {
    const container = document.getElementById("builderDestChips");
    if (!container) return;

    container.innerHTML = DATA.destinations
      .map((dest) => {
        const selected = state.builder.selectedDests.includes(dest.id);
        return `
        <button type="button" class="dest-chip-btn ${selected ? "selected" : ""}" data-builder-dest="${dest.id}">
          <span>${escapeHTML(dest.name)}</span>
          ${dest.selfDriveHub ? `<span class="dest-chip-hub">Self-Drive Hub</span>` : ""}
        </button>
      `;
      })
      .join("");
  }

  function populateBuilderVehicles() {
    const sel = document.getElementById("builderVehiclePick");
    if (!sel) return;
    sel.innerHTML = DATA.selfDriveFleet
      .map(
        (car) =>
          `<option value="${car.id}" ${car.id === state.builder.vehicleId ? "selected" : ""}>${escapeHTML(car.name)} (${formatINR(car.ratePerDay)}/day)</option>`
      )
      .join("");
  }

  function buildDaySequence(orderedDests, totalDays) {
    const paceNotes = {
      balanced: "Balanced pacing with relaxed meal halts and sunset sightseeing.",
      heritage: "Includes dedicated Kalinga temple architecture & local craft stops.",
      relaxed: "Leisurely morning departures with extra resort/beach downtime.",
      adventure: "Early-morning starts tuned for peaks, waterfalls & safari gates."
    };

    const blocks = [];
    // Collect curated rich day blocks for every chosen destination
    orderedDests.forEach((dest, destIdx) => {
      const prevDest = destIdx > 0 ? orderedDests[destIdx - 1] : null;
      dest.itineraryDays.forEach((tpl, tplIdx) => {
        const transferText =
          tplIdx === 0 && prevDest
            ? `Scenic drive from ${prevDest.name} to ${dest.name}. `
            : "";
        blocks.push({
          destName: dest.name,
          title: tpl.title,
          detail: `${transferText}${tpl.morning} ${tpl.afternoon} ${tpl.evening}`
        });
      });
    });

    const result = [];
    if (totalDays <= blocks.length) {
      // Compress evenly so every selected destination appears cleanly
      for (let i = 0; i < totalDays; i++) {
        const mappedIdx = Math.min(
          blocks.length - 1,
          Math.floor((i * blocks.length) / totalDays)
        );
        const blk = blocks[mappedIdx];
        result.push({
          dayLabel: `Day ${i + 1}`,
          region: blk.destName,
          title: blk.title,
          detail: blk.detail
        });
      }
    } else {
      // Expand with arrival/leisure/departure days naturally
      blocks.forEach((blk, idx) => {
        result.push({
          dayLabel: `Day ${idx + 1}`,
          region: blk.destName,
          title: blk.title,
          detail: blk.detail
        });
      });

      let extraCounter = 1;
      while (result.length < totalDays) {
        const isFinal = result.length === totalDays - 1;
        const anchorDest = orderedDests[extraCounter % orderedDests.length];
        if (isFinal) {
          const dropPoint =
            state.builder.mode === "self-drive"
              ? state.builder.pickupHub
              : "Bhubaneswar Airport / Railway Station";
          result.push({
            dayLabel: `Day ${result.length + 1}`,
            region: anchorDest.name,
            title: `Local Handicrafts & Return to ${dropPoint}`,
            detail: `Leisurely breakfast, local Odisha handloom/souvenir stop (Pattachitra, Ikat or Koraput spice), and comfortable return transfer to ${dropPoint}.`
          });
        } else {
          result.push({
            dayLabel: `Day ${result.length + 1}`,
            region: anchorDest.name,
            title: `${anchorDest.name} Slow Exploration & Culinary Trail`,
            detail: `Extra full day in ${anchorDest.name} tailored to your pace: ${paceNotes[state.builder.pace]} Savour ${anchorDest.localFlavours}`
          });
        }
        extraCounter++;
      }
    }

    // Re-number sequentially
    return result.map((item, i) => ({
      ...item,
      dayLabel: `Day ${i + 1}`
    }));
  }

  function generateCustomItinerary() {
    const b = state.builder;
    const orderedDests = b.selectedDests
      .map(getDestById)
      .filter(Boolean)
      .sort((a, z) => a.routeOrder - z.routeOrder);

    const hasRemoteHighlands = orderedDests.some((d) => !d.selfDriveHub);
    const noticeBox = document.getElementById("builderModeNotice");
    const sdSubOpts = document.getElementById("builderSelfDriveOpts");

    if (sdSubOpts) {
      sdSubOpts.classList.toggle("hidden", b.mode === "chauffeur");
    }

    if (noticeBox) {
      const notices = [];
      if (b.mode === "self-drive") {
        if (hasRemoteHighlands) {
          notices.push(
            `Self-Drive pickup/drop operates exclusively in Bhubaneswar, Puri, Konark & Cuttack. Your trip to ${orderedDests
              .filter((d) => !d.selfDriveHub)
              .map((d) => d.name)
              .join(", ")} is structured as a round-trip from ${b.pickupHub} (or choose Hybrid mode for mountain chauffeurs).`
          );
        } else {
          notices.push(
            `Direct self-drive handover ready in ${b.pickupHub} with drop flexibility across Bhubaneswar, Puri, Konark & Cuttack.`
          );
        }
      } else if (b.mode === "hybrid") {
        notices.push(
          `Hybrid Plan: Pick up a self-drive vehicle in ${b.pickupHub} for coastal sightseeing + dedicated Raahtrips chauffeur SUV for hill/wildlife legs.`
        );
      }

      if (b.days < orderedDests.length) {
        notices.push(
          `Tip: You picked ${orderedDests.length} destinations for ${b.days} days—we blended stops tightly, or slide duration to ${orderedDests.length + 1}+ days for a calmer pace.`
        );
      }

      if (notices.length) {
        noticeBox.innerHTML = notices.join("<br>");
        noticeBox.classList.remove("hidden");
      } else {
        noticeBox.classList.add("hidden");
      }
    }

    const plan = buildDaySequence(orderedDests, b.days);
    b.generatedPlan = plan;

    // Estimate pricing cleanly
    const stayNightRates = {
      comfort: 2800,
      boutique: 4500,
      luxury: 7900,
      "transport-only": 0
    };
    const rooms = Math.max(1, Math.ceil(b.adults / 2));
    const nights = Math.max(1, b.days - 1);
    const stayCost =
      rooms * nights * stayNightRates[b.stayTier] +
      (b.stayTier === "transport-only" ? 0 : b.children * nights * 650);

    let transportCost = 0;
    const selectedCar =
      DATA.selfDriveFleet.find((c) => c.id === b.vehicleId) || DATA.selfDriveFleet[2];

    if (b.mode === "chauffeur") {
      const dailyChauffeur = b.adults + b.children > 4 ? 3800 : 2800;
      transportCost = b.days * dailyChauffeur;
    } else if (b.mode === "self-drive") {
      transportCost = b.days * selectedCar.ratePerDay;
    } else {
      transportCost = b.days * Math.round((selectedCar.ratePerDay + 3200) / 2);
    }

    const activityAllowance = orderedDests.length * 900 * Math.max(1, b.adults);
    const totalEstimate = Math.round((stayCost + transportCost + activityAllowance) / 100) * 100;
    b.estimatedTotal = totalEstimate;

    // Update UI
    const routeLine = orderedDests.map((d) => d.name).join(" → ");
    const titleEl = document.getElementById("previewTitle");
    const routeEl = document.getElementById("previewRouteLine");
    const totalEl = document.getElementById("previewTotalCost");
    const perPersonEl = document.getElementById("previewPerPerson");
    const tagsEl = document.getElementById("previewMetaTags");
    const timelineEl = document.getElementById("previewTimeline");

    if (titleEl) {
      titleEl.textContent = `${b.days}-Day Odisha Custom Journey (${nights} Nights)`;
    }
    if (routeEl) {
      routeEl.textContent = routeLine;
    }
    if (totalEl) {
      totalEl.textContent = formatINR(totalEstimate);
    }
    if (perPersonEl) {
      perPersonEl.textContent = `~${formatINR(totalEstimate / Math.max(1, b.adults))} / adult`;
    }
    if (tagsEl) {
      const modeLabel =
        b.mode === "chauffeur"
          ? "Private AC Chauffeur"
          : b.mode === "self-drive"
          ? `Self-Drive: ${selectedCar.name} (${b.pickupHub})`
          : `Hybrid (${selectedCar.name} + Hill SUV)`;

      const stayLabels = {
        comfort: "Comfort 3★ Stays",
        boutique: "Boutique Heritage",
        luxury: "Luxury Resorts",
        "transport-only": "Vehicle Only"
      };

      tagsEl.innerHTML = `
        <span class="preview-tag">${b.adults} Adults${b.children ? `, ${b.children} Kids` : ""}</span>
        <span class="preview-tag">${escapeHTML(modeLabel)}</span>
        <span class="preview-tag">${escapeHTML(stayLabels[b.stayTier])}</span>
      `;
    }
    if (timelineEl) {
      timelineEl.innerHTML = plan
        .map(
          (item) => `
        <div class="day-plan-item">
          <div class="day-plan-head">
            <strong>${escapeHTML(item.dayLabel)}: ${escapeHTML(item.title)}</strong>
            <span class="day-plan-badge">${escapeHTML(item.region)}</span>
          </div>
          <p>${escapeHTML(item.detail)}</p>
        </div>
      `
        )
        .join("");
    }
  }

  function formatItineraryPlainText() {
    const b = state.builder;
    const name = document.getElementById("builderTravelerName")?.value.trim();
    const phone = document.getElementById("builderTravelerPhone")?.value.trim();
    const notes = document.getElementById("builderNotes")?.value.trim();
    const destNames = b.selectedDests
      .map((id) => getDestById(id)?.name)
      .filter(Boolean)
      .join(", ");

    const car = DATA.selfDriveFleet.find((c) => c.id === b.vehicleId);
    const modeInfo =
      b.mode === "chauffeur"
        ? "Private Chauffeur AC Cab"
        : `${b.mode.toUpperCase()} — Pickup: ${b.pickupHub} (${car?.name || "SUV"})`;

    const lines = [
      `RAAHTRIPS.COM — Custom Odisha Itinerary`,
      `Duration: ${b.days} Days / ${b.days - 1} Nights`,
      `Travelers: ${b.adults} Adults, ${b.children} Children`,
      `Destinations: ${destNames}`,
      `Transport: ${modeInfo}`,
      `Stay Tier: ${b.stayTier}`,
      `Estimated Quote: ${formatINR(b.estimatedTotal)}`,
      name ? `Guest Name: ${name}` : null,
      phone ? `Guest Phone: ${phone}` : null,
      notes ? `Special Requests: ${notes}` : null,
      ``,
      `DAY-BY-DAY PLAN:`,
      ...b.generatedPlan.map(
        (d) => `${d.dayLabel} (${d.region}) - ${d.title}: ${d.detail}`
      )
    ].filter((l) => l !== null);

    return lines.join("\n");
  }

  function initCustomBuilder() {
    renderBuilderChips();
    populateBuilderVehicles();

    document.getElementById("builderDestChips")?.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-builder-dest]");
      if (btn) toggleBuilderDestination(btn.dataset.builderDest, false);
    });

    document.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const preset = btn.dataset.preset;
        if (preset === "coastal") {
          state.builder.selectedDests = ["bhubaneswar", "konark", "puri"];
          state.builder.days = 4;
        } else if (preset === "highlands") {
          state.builder.selectedDests = ["daringbadi", "koraput"];
          state.builder.days = 6;
        } else {
          state.builder.selectedDests = DATA.destinations.map((d) => d.id);
          state.builder.days = 9;
        }
        const range = document.getElementById("builderDaysRange");
        if (range) range.value = String(state.builder.days);
        document.getElementById("builderDaysValue").textContent = `${state.builder.days} Days / ${state.builder.days - 1} Nights`;
        renderBuilderChips();
        renderDestinations();
        generateCustomItinerary();
      });
    });

    const daysRange = document.getElementById("builderDaysRange");
    daysRange?.addEventListener("input", (e) => {
      state.builder.days = Number(e.target.value);
      document.getElementById("builderDaysValue").textContent = `${state.builder.days} Days / ${state.builder.days - 1} Nights`;
      generateCustomItinerary();
    });

    document.querySelectorAll(".stepper-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.target;
        const delta = Number(btn.dataset.delta);
        if (target === "adults") {
          state.builder.adults = Math.max(1, Math.min(20, state.builder.adults + delta));
          document.getElementById("adultsCount").textContent = String(state.builder.adults);
        } else {
          state.builder.children = Math.max(0, Math.min(12, state.builder.children + delta));
          document.getElementById("childrenCount").textContent = String(state.builder.children);
        }
        generateCustomItinerary();
      });
    });

    document.getElementById("builderModeSelector")?.addEventListener("click", (e) => {
      const card = e.target.closest("[data-mode]");
      if (!card) return;
      state.builder.mode = card.dataset.mode;
      document
        .querySelectorAll("#builderModeSelector .mode-card")
        .forEach((c) => c.classList.toggle("active", c === card));
      generateCustomItinerary();
    });

    document.getElementById("builderPickupHub")?.addEventListener("change", (e) => {
      state.builder.pickupHub = e.target.value;
      generateCustomItinerary();
    });

    document.getElementById("builderVehiclePick")?.addEventListener("change", (e) => {
      state.builder.vehicleId = e.target.value;
      generateCustomItinerary();
    });

    document.getElementById("builderStayTier")?.addEventListener("change", (e) => {
      state.builder.stayTier = e.target.value;
      generateCustomItinerary();
    });

    document.getElementById("builderPace")?.addEventListener("change", (e) => {
      state.builder.pace = e.target.value;
      generateCustomItinerary();
    });

    let lastSavedItinerarySig = "";
    const getItinerarySnapshot = () => {
      const guest = document.getElementById("builderTravelerName")?.value.trim() || "";
      const phone = document.getElementById("builderTravelerPhone")?.value.trim() || "";
      const notes = document.getElementById("builderNotes")?.value.trim() || "";
      return {
        travelerName: guest,
        travelerPhone: phone,
        selectedDests: state.builder.selectedDests,
        days: state.builder.days,
        adults: state.builder.adults,
        children: state.builder.children,
        mode: state.builder.mode,
        pickupHub: state.builder.pickupHub,
        vehicleId: state.builder.vehicleId,
        stayTier: state.builder.stayTier,
        pace: state.builder.pace,
        notes,
        estimatedTotal: state.builder.estimatedTotal,
        generatedPlan: state.builder.generatedPlan
      };
    };

    document.getElementById("sendItineraryWhatsappBtn")?.addEventListener("click", () => {
      const text = formatItineraryPlainText();
      window.open(makeWhatsAppURL(text), "_blank", "noopener,noreferrer");

      const snap = getItinerarySnapshot();
      const sig = JSON.stringify([snap.selectedDests, snap.days, snap.adults, snap.children, snap.mode, snap.travelerPhone]);
      if (window.RAAH_BACKEND && sig !== lastSavedItinerarySig) {
        lastSavedItinerarySig = sig;
        window.RAAH_BACKEND.saveCustomItinerary({ ...snap, status: "whatsapp_sent" });
      }
    });

    document.getElementById("printItineraryBtn")?.addEventListener("click", () => {
      window.print();
    });

    document.getElementById("requestFormalQuoteBtn")?.addEventListener("click", async () => {
      const btn = document.getElementById("requestFormalQuoteBtn");
      const box = document.getElementById("builderConfirmationBox");
      if (!box) return;

      const snap = getItinerarySnapshot();
      const guest = snap.travelerName || "Guest";

      if (btn) {
        btn.disabled = true;
        btn.textContent = "Saving Quote Request...";
      }

      let res = { ok: false, referenceCode: `RAAH-ITN-${Math.floor(1000 + Math.random() * 9000)}` };
      if (window.RAAH_BACKEND) {
        res = await window.RAAH_BACKEND.saveCustomItinerary({ ...snap, status: "quoted" });
        if (res.ok) {
          lastSavedItinerarySig = JSON.stringify([snap.selectedDests, snap.days, snap.adults, snap.children, snap.mode, snap.travelerPhone]);
        }
      }

      if (btn) {
        btn.disabled = false;
        btn.textContent = "Request Formal Quote";
      }

      const missingContactHint =
        !snap.travelerName || !snap.travelerPhone
          ? "<br><small style=\"color:#f4dfae;\">Tip: Add your Name &amp; Phone in Step 04 so our team can reach back directly.</small>"
          : "";

      const storageNote = res.ok
        ? `Saved securely to Supabase (<code>custom_itineraries</code> • Ref: ${escapeHTML(res.referenceCode)}).`
        : `Generated locally${res.error ? ` (${escapeHTML(res.error.message || "network error")})` : " (connect online to sync automatically)"}.`;

      box.innerHTML = `
        <strong>Formal Quote Request Logged (${escapeHTML(res.referenceCode)})!</strong><br>
        Thank you, ${escapeHTML(guest)}. ${storageNote} Our Sundarpada, Bhubaneswar team will review your custom route and contact you—or tap <em>Send Plan on WhatsApp</em> / call <strong>+91 97776 18819</strong>.${missingContactHint}
      `;
      box.classList.remove("hidden");
      showToast(`Formal quote saved (${res.referenceCode})`);
    });

    generateCustomItinerary();
  }

  // ---------- Modal Cross-Actions & Contact Form ----------
  function initGlobalDelegation() {
    document.getElementById("detailModal")?.addEventListener("click", (e) => {
      const addDestBtn = e.target.closest("[data-modal-add-dest]");
      if (addDestBtn) {
        const destId = addDestBtn.dataset.modalAddDest;
        if (!state.builder.selectedDests.includes(destId)) {
          state.builder.selectedDests.push(destId);
        }
        renderBuilderChips();
        renderDestinations();
        generateCustomItinerary();
        closeModal();
        document.getElementById("itinerary")?.scrollIntoView({ behavior: "smooth" });
        showToast(`${getDestById(destId)?.name} ready in Custom Itinerary Maker!`);
        return;
      }

      const loadPkgBtn = e.target.closest("[data-load-pkg-builder]");
      if (loadPkgBtn) {
        const pkg = DATA.packages.find((p) => p.id === loadPkgBtn.dataset.loadPkgBuilder);
        if (pkg) {
          state.builder.selectedDests = [...pkg.destinations];
          state.builder.days = pkg.daysCount;
          const range = document.getElementById("builderDaysRange");
          if (range) range.value = String(pkg.daysCount);
          document.getElementById("builderDaysValue").textContent = `${pkg.daysCount} Days / ${pkg.daysCount - 1} Nights`;
          renderBuilderChips();
          renderDestinations();
          generateCustomItinerary();
          closeModal();
          document.getElementById("itinerary")?.scrollIntoView({ behavior: "smooth" });
          showToast(`Loaded "${pkg.title}" into Custom Itinerary Maker!`);
        }
        return;
      }

      const jumpLink = e.target.closest("[data-modal-close-jump]");
      if (jumpLink) {
        closeModal();
        return;
      }
    });

    document.getElementById("detailModal")?.addEventListener("submit", async (e) => {
      const pkgForm = e.target.closest("#pkgInquiryForm");
      if (pkgForm) {
        e.preventDefault();
        const btn = document.getElementById("pkgSaveBtn");
        const box = document.getElementById("pkgModalConfirmBox");
        const customerName = document.getElementById("pkgCustomerName")?.value.trim() || "";
        const customerPhone = document.getElementById("pkgCustomerPhone")?.value.trim() || "";
        const travelersCount = Number(document.getElementById("pkgTravelers")?.value) || 2;
        const preferredStartDate = document.getElementById("pkgStartDate")?.value || "";
        const notes = document.getElementById("pkgNotes")?.value.trim() || "";
        if (!btn || !box || customerName.length < 2 || customerPhone.length < 7) {
          showToast("Please enter a valid name and phone number.");
          return;
        }

        btn.disabled = true;
        btn.textContent = "Submitting Inquiry...";

        let res = { ok: false, referenceCode: `RAAH-PKG-${Math.floor(1000 + Math.random() * 9000)}` };
        if (window.RAAH_BACKEND) {
          res = await window.RAAH_BACKEND.savePackageInquiry({
            packageId: btn.dataset.pkgId,
            packageTitle: btn.dataset.pkgTitle,
            customerName,
            customerPhone,
            travelersCount,
            preferredStartDate,
            notes
          });
        }

        btn.disabled = false;
        btn.textContent = "Submit Package Inquiry";

        const syncText = res.ok
          ? "Saved securely in Raahtrips Supabase backend."
          : "Prepared locally—tap Enquire on WhatsApp if offline.";

        box.innerHTML = `<strong>Package Inquiry Logged (${escapeHTML(res.referenceCode)})</strong> for <em>${escapeHTML(btn.dataset.pkgTitle)}</em>.<br>${syncText} Our Bhubaneswar coordinator will contact <strong>${escapeHTML(customerPhone)}</strong>.`;
        box.classList.remove("hidden");
        showToast(`Package inquiry submitted (${res.referenceCode})`);
        pkgForm.reset();
        return;
      }

      const sdForm = e.target.closest("#sdBookingForm");
      if (!sdForm) return;
      e.preventDefault();

      const btn = document.getElementById("sdSaveHoldBtn");
      const box = document.getElementById("sdModalHoldBox");
      const customerName = document.getElementById("sdCustomerName")?.value.trim() || "";
      const customerPhone = document.getElementById("sdCustomerPhone")?.value.trim() || "";
      const kycFile = document.getElementById("sdKycFile")?.files?.[0] || null;
      if (!btn || !box || customerName.length < 2 || customerPhone.length < 7) {
        showToast("Please enter a valid name and phone number.");
        return;
      }

      btn.disabled = true;
      btn.textContent = kycFile ? "Uploading KYC & Saving..." : "Saving Hold...";

      let res = { ok: false, referenceCode: `RAAH-SD-${Math.floor(1000 + Math.random() * 9000)}` };
      if (window.RAAH_BACKEND) {
        res = await window.RAAH_BACKEND.saveSelfDriveBooking(
          {
            vehicleId: btn.dataset.sdVehicleId,
            vehicleName: btn.dataset.sdVehicleName,
            pickupCity: btn.dataset.sdPickupCity,
            pickupLandmark: btn.dataset.sdPickupPoint,
            dropCity: btn.dataset.sdDropCity,
            pickupDate: btn.dataset.sdStartDate,
            returnDate: btn.dataset.sdEndDate,
            rentalDays: Number(btn.dataset.sdDays) || 1,
            estimatedTotal: Number(btn.dataset.sdTotal) || 0,
            customerName,
            customerPhone
          },
          kycFile
        );
      }

      btn.disabled = false;
      btn.textContent = "Save Booking Hold";

      if (res.error) {
        showToast(res.error.message || "Could not save hold online; use WhatsApp.");
      }

      const statusText = res.ok
        ? `Saved to backend database${res.kycUploaded ? " with private KYC document attached" : ""}.`
        : "Hold reference prepared locally—tap WhatsApp to confirm immediately.";

      box.innerHTML = `<strong>Vehicle Hold Confirmed (${escapeHTML(res.referenceCode)})</strong> for ${escapeHTML(btn.dataset.sdVehicleName)}.<br>${statusText} Our local ${escapeHTML(btn.dataset.sdPickupCity)} hub desk will contact <strong>${escapeHTML(customerPhone)}</strong>.`;
      box.classList.remove("hidden");
      showToast(`Booking hold ${res.referenceCode}`);
    });

    document.getElementById("contactForm")?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("contactName")?.value.trim();
      const phone = document.getElementById("contactPhone")?.value.trim();
      const service = document.getElementById("contactService")?.value;
      const startDate = document.getElementById("contactDate")?.value || "";
      const message = document.getElementById("contactMessage")?.value.trim() || "";
      const box = document.getElementById("contactConfirmation");
      const submitBtn = e.target.querySelector('button[type="submit"]');
      if (!name || !phone || !box) return;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Submitting...";
      }

      let res = { ok: false, referenceCode: `RAAH-INQ-${Math.floor(1000 + Math.random() * 9000)}` };
      if (window.RAAH_BACKEND) {
        res = await window.RAAH_BACKEND.saveContactInquiry({
          fullName: name,
          phone,
          serviceType: service,
          preferredStartDate: startDate,
          message
        });
      }

      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = "Submit Callback Request";
      }

      const syncNote = res.ok
        ? "Saved securely in our Sundarpada CRM."
        : "Prepared locally (tap WhatsApp if offline).";

      box.innerHTML = `
        <strong>Callback Request Received (${escapeHTML(res.referenceCode)})!</strong><br>
        Thank you, ${escapeHTML(name)}. ${syncNote} Our desk has logged your <strong>${escapeHTML(service)}</strong> inquiry for <strong>${escapeHTML(phone)}</strong>.
      `;
      box.classList.remove("hidden");
      showToast(`Inquiry submitted (${res.referenceCode})`);
      e.target.reset();
    });
  }

  // ---------- Boot ----------
  document.addEventListener("DOMContentLoaded", async () => {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initNavigation();
    initModal();
    initDestinations();
    initPackages();
    initSelfDrive();
    initCustomBuilder();
    initGlobalDelegation();

    const syncLive = async () => {
      if (!window.RAAH_BACKEND || !window.RAAH_BACKEND.isAvailable()) return;
      const live = await window.RAAH_BACKEND.fetchLiveCatalog();
      if (live && live.destinations.length && live.packages.length && live.selfDriveFleet.length) {
        DATA.destinations = live.destinations;
        DATA.packages = live.packages;
        DATA.selfDriveFleet = live.selfDriveFleet;
        renderDestinations();
        renderPackages();
        renderSelfDriveFleet();
        renderBuilderChips();
        populateBuilderVehicles();
        generateCustomItinerary();
      }
    };

    if (window.RAAH_BACKEND && window.RAAH_BACKEND.isAvailable()) {
      syncLive();
    } else {
      window.addEventListener("load", syncLive, { once: true });
    }
  });
})();
