/* Apex Auto Studio — Full Interactive Application Logic */
(function () {
  "use strict";

  const DATA = window.APEX_DATA;
  const STORAGE_KEY = "apex_auto_studio_bookings_v1";

  const state = {
    heroVehicleId: "coupe",
    serviceFilter: "All",
    vehicleId: "coupe",
    packageId: "signature",
    addOnIds: new Set(),
    galleryFilter: "All",
    lightboxIndex: 0,
    filteredGallery: [...DATA.gallery],
    compareId: DATA.comparisons[0].id,
    billingMode: "monthly",
    aftercareIndex: 0,
    giftAmount: 250,
    bookingMode: "studio",
    bookingSlot: "08:30 AM",
    lastConfirmedBooking: null,
    savedBookings: loadBookings()
  };

  /* ----------------------------------------------------------------------
     Helpers
  ---------------------------------------------------------------------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function formatMoney(num) {
    return "$" + Math.round(num).toLocaleString("en-US");
  }

  function formatHours(hours) {
    if (hours >= 24) {
      const days = Math.round((hours / 10) * 10) / 10;
      return `${Math.max(2, Math.round(days))} days`;
    }
    if (hours >= 10) {
      return `${Math.round(hours)} hrs`;
    }
    return `${hours % 1 === 0 ? hours : hours.toFixed(1)} hrs`;
  }

  function getVehicle(id = state.vehicleId) {
    return DATA.vehicleTypes.find((v) => v.id === id) || DATA.vehicleTypes[0];
  }

  function getPackage(id = state.packageId) {
    return DATA.packages.find((p) => p.id === id) || DATA.packages[0];
  }

  function computeEstimate() {
    const vehicle = getVehicle(state.vehicleId);
    const pkg = getPackage(state.packageId);
    const packagePrice = Math.round((pkg.basePrice * vehicle.multiplier) / 5) * 5;
    let total = packagePrice;
    let hours = pkg.baseHours + vehicle.timeDelta;
    const selectedAddOns = [];

    state.addOnIds.forEach((id) => {
      const add = DATA.addOns.find((a) => a.id === id);
      if (add) {
        total += add.price;
        hours += add.hours;
        selectedAddOns.push(add);
      }
    });

    const mobileAlreadyAdded = state.addOnIds.has("mobile");
    if (state.bookingMode === "mobile" && !mobileAlreadyAdded) {
      total += 49;
    }

    return { vehicle, pkg, packagePrice, selectedAddOns, total, hours };
  }

  function loadBookings() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  function saveBookings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.savedBookings));
    } catch {
      // Ignore storage quota errors
    }
    renderSavedBookings();
  }

  function showToast(msg) {
    const wrap = $("#toastContainer");
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    wrap.appendChild(el);
    setTimeout(() => {
      el.style.opacity = "0";
      el.style.transform = "translateY(8px)";
      el.style.transition = "0.25s ease";
      setTimeout(() => el.remove(), 260);
    }, 3400);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* ----------------------------------------------------------------------
     Header Scroll & Navigation Drawer
  ---------------------------------------------------------------------- */
  function initHeaderAndDrawers() {
    const header = $("#siteHeader");
    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 36);
    }, { passive: true });

    const mobileBtn = $("#mobileMenuBtn");
    const mobileDrawer = $("#mobileNavDrawer");
    const mobileBackdrop = $("#mobileNavBackdrop");
    const closeMobileBtn = $("#closeMobileNavBtn");

    function setMobileOpen(open) {
      mobileDrawer.classList.toggle("open", open);
      mobileDrawer.setAttribute("aria-hidden", String(!open));
      mobileBackdrop.hidden = !open;
      mobileBtn.setAttribute("aria-expanded", String(open));
      document.body.style.overflow = open ? "hidden" : "";
    }

    mobileBtn.addEventListener("click", () => setMobileOpen(true));
    closeMobileBtn.addEventListener("click", () => setMobileOpen(false));
    mobileBackdrop.addEventListener("click", () => setMobileOpen(false));
    $$(".mobile-nav-links a, .mobile-nav-footer a").forEach((a) => {
      a.addEventListener("click", () => setMobileOpen(false));
    });

    // Saved Bookings Drawer
    const bookingsDrawer = $("#bookingsDrawer");
    const bookingsBackdrop = $("#bookingsBackdrop");
    const openBookings = () => {
      setMobileOpen(false);
      bookingsDrawer.classList.add("open");
      bookingsDrawer.setAttribute("aria-hidden", "false");
      bookingsBackdrop.hidden = false;
      document.body.style.overflow = "hidden";
      renderSavedBookings();
    };
    const closeBookings = () => {
      bookingsDrawer.classList.remove("open");
      bookingsDrawer.setAttribute("aria-hidden", "true");
      bookingsBackdrop.hidden = true;
      document.body.style.overflow = "";
    };

    $("#openMyBookingsBtn").addEventListener("click", openBookings);
    $("#mobileMyBookingsBtn").addEventListener("click", openBookings);
    $("#closeBookingsBtn").addEventListener("click", closeBookings);
    bookingsBackdrop.addEventListener("click", closeBookings);
  }

  /* ----------------------------------------------------------------------
     Hero Quick Price Widget
  ---------------------------------------------------------------------- */
  function renderHeroPrices() {
    const vehicle = getVehicle(state.heroVehicleId);
    const items = [
      { label: "Exterior Detail", price: 179 },
      { label: "Interior Restoration", price: 219 },
      { label: "Signature Full Detail", price: 449 },
      { label: "9H Ceramic Coating", price: 899 },
      { label: "Front PPF Shield", price: 1299 }
    ];
    $("#heroPriceList").innerHTML = items
      .map((item) => {
        const calc = Math.round((item.price * vehicle.multiplier) / 5) * 5;
        return `<li><span>${escapeHtml(item.label)}</span><span class="price">${formatMoney(calc)}</span></li>`;
      })
      .join("");
  }

  function initHero() {
    $$("#heroSizePills .pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("#heroSizePills .pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.heroVehicleId = btn.dataset.vehicle;
        renderHeroPrices();
      });
    });
    renderHeroPrices();
  }

  /* ----------------------------------------------------------------------
     Partners Strip
  ---------------------------------------------------------------------- */
  function renderPartners() {
    $("#partnersGrid").innerHTML = DATA.partners
      .map((p) => `
        <div class="partner-item">
          <div class="partner-name">${escapeHtml(p.name)}</div>
          <div class="partner-role">${escapeHtml(p.role)}</div>
        </div>
      `)
      .join("");
  }

  /* ----------------------------------------------------------------------
     Services Grid & Details Modal
  ---------------------------------------------------------------------- */
  function renderServices() {
    const list = state.serviceFilter === "All"
      ? DATA.services
      : DATA.services.filter((s) => s.category === state.serviceFilter);

    $("#servicesGrid").innerHTML = list
      .map((s) => `
        <article class="service-card reveal visible">
          <div class="service-card-media">
            <img src="${escapeHtml(s.image)}" alt="${escapeHtml(s.title)}" loading="lazy" />
            <span class="service-pill">${escapeHtml(s.category)}</span>
          </div>
          <div class="service-card-body">
            <h3>${escapeHtml(s.title)}</h3>
            <div class="service-card-sub">${escapeHtml(s.subtitle)}</div>
            <p class="service-card-summary">${escapeHtml(s.summary)}</p>
            <div class="service-card-meta">
              <div class="service-price"><span>From</span>${formatMoney(s.startingPrice)}</div>
              <span class="mono small muted">${escapeHtml(s.duration)}</span>
            </div>
            <div class="service-card-actions">
              <button type="button" class="btn btn-outline btn-sm" data-service-detail="${escapeHtml(s.id)}">Details</button>
              <a href="#booking" class="btn btn-primary btn-sm" data-service-book="${escapeHtml(s.id)}">Book</a>
            </div>
          </div>
        </article>
      `)
      .join("");

    $$("[data-service-detail]").forEach((btn) => {
      btn.addEventListener("click", () => openServiceModal(btn.dataset.serviceDetail));
    });
    $$("[data-service-book]").forEach((btn) => {
      btn.addEventListener("click", () => preselectPackageFromService(btn.dataset.serviceBook));
    });
  }

  function preselectPackageFromService(serviceId) {
    if (serviceId === "correction" || serviceId === "ceramic") {
      state.packageId = "showpiece";
    } else if (serviceId === "ppf") {
      state.packageId = "armor";
    } else if (serviceId === "exterior") {
      state.packageId = "essential";
    } else {
      state.packageId = "signature";
    }
    if (serviceId === "engine") state.addOnIds.add("engine-bay");
    if (serviceId === "wheels") state.addOnIds.add("wheel-coat");
    syncCalculatorAndBooking();
    showToast("Package updated in your estimate & booking form.");
  }

  function openServiceModal(serviceId) {
    const s = DATA.services.find((item) => item.id === serviceId);
    if (!s) return;
    $("#serviceModalImg").src = s.image;
    $("#serviceModalImg").alt = s.title;
    $("#serviceModalCategory").textContent = s.category;
    $("#serviceModalTitle").textContent = s.title;
    $("#serviceModalSummary").textContent = s.summary;
    $("#serviceModalPrice").textContent = formatMoney(s.startingPrice);
    $("#serviceModalDuration").textContent = s.duration;
    $("#serviceModalList").innerHTML = s.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("");
    $("#serviceModalBookBtn").onclick = () => {
      preselectPackageFromService(s.id);
      closeModal("serviceModal");
    };
    openModal("serviceModal");
  }

  function initServiceFilters() {
    $$("#serviceFilters .filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        $$("#serviceFilters .filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        state.serviceFilter = pill.dataset.filter;
        renderServices();
      });
    });
  }

  /* ----------------------------------------------------------------------
     Interactive Packages & Pricing Calculator
  ---------------------------------------------------------------------- */
  function renderVehicleSelector() {
    $("#vehicleSelector").innerHTML = DATA.vehicleTypes
      .map((v) => `
        <button type="button" class="vehicle-card ${v.id === state.vehicleId ? "active" : ""}" data-calc-vehicle="${escapeHtml(v.id)}">
          <strong>${escapeHtml(v.label)}</strong>
          <span>${escapeHtml(v.desc)}</span>
          <span class="vehicle-mult">${v.multiplier === 1 ? "Base pricing" : `+${Math.round((v.multiplier - 1) * 100)}% size adjustment`}</span>
        </button>
      `)
      .join("");

    $$("[data-calc-vehicle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.vehicleId = btn.dataset.calcVehicle;
        syncCalculatorAndBooking();
      });
    });
  }

  function renderPackages() {
    const vehicle = getVehicle(state.vehicleId);
    $("#packagesGrid").innerHTML = DATA.packages
      .map((p) => {
        const price = Math.round((p.basePrice * vehicle.multiplier) / 5) * 5;
        const hrs = formatHours(p.baseHours + vehicle.timeDelta);
        const isSel = p.id === state.packageId;
        return `
          <article class="package-card ${p.popular ? "popular" : ""} ${isSel ? "selected" : ""}" data-select-package="${escapeHtml(p.id)}" tabindex="0" role="button" aria-pressed="${isSel}">
            <span class="pkg-badge">${escapeHtml(p.badge)}</span>
            <h3>${escapeHtml(p.name)}</h3>
            <div class="pkg-price-row">
              <span class="pkg-price">${formatMoney(price)}</span>
              <span class="pkg-time">~ ${hrs}</span>
            </div>
            <p class="pkg-tagline">${escapeHtml(p.tagline)}</p>
            <ul class="check-list">
              ${p.inclusions.map((i) => `<li>${escapeHtml(i)}</li>`).join("")}
            </ul>
            <span class="btn ${isSel ? "btn-primary" : "btn-outline"} btn-full btn-sm">
              ${isSel ? "✓ Selected Package" : "Select Package"}
            </span>
          </article>
        `;
      })
      .join("");

    $$("[data-select-package]").forEach((card) => {
      const select = () => {
        state.packageId = card.dataset.selectPackage;
        syncCalculatorAndBooking();
      };
      card.addEventListener("click", select);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          select();
        }
      });
    });
  }

  function renderAddOns() {
    $("#addonsGrid").innerHTML = DATA.addOns
      .map((a) => {
        const active = state.addOnIds.has(a.id);
        return `
          <button type="button" class="addon-card ${active ? "active" : ""}" data-toggle-addon="${escapeHtml(a.id)}" aria-pressed="${active}">
            <div class="addon-info">
              <strong>${active ? "✓ " : "+ "}${escapeHtml(a.name)}</strong>
              <span>${escapeHtml(a.desc)}</span>
            </div>
            <span class="addon-price">+${formatMoney(a.price)}</span>
          </button>
        `;
      })
      .join("");

    $$("[data-toggle-addon]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleAddon;
        if (state.addOnIds.has(id)) {
          state.addOnIds.delete(id);
          if (id === "mobile") state.bookingMode = "studio";
        } else {
          state.addOnIds.add(id);
          if (id === "mobile") state.bookingMode = "mobile";
        }
        syncCalculatorAndBooking();
      });
    });
  }

  function renderEstimateBar() {
    const est = computeEstimate();
    $("#estVehicleLabel").textContent = est.vehicle.label;
    $("#estPackageLabel").textContent = est.pkg.name;
    $("#estAddonsLabel").textContent = est.selectedAddOns.length
      ? `• +${est.selectedAddOns.length} add-on${est.selectedAddOns.length > 1 ? "s" : ""}`
      : "• No add-ons selected";
    $("#estDurationLabel").textContent = formatHours(est.hours);
    $("#estTotalLabel").textContent = formatMoney(est.total);
  }

  function syncCalculatorAndBooking() {
    renderVehicleSelector();
    renderPackages();
    renderAddOns();
    renderEstimateBar();
    syncBookingControls();
  }

  /* ----------------------------------------------------------------------
     Before / After Comparison Slider
  ---------------------------------------------------------------------- */
  function renderCompareTabs() {
    $("#compareTabs").innerHTML = DATA.comparisons
      .map((c) => `
        <button type="button" class="filter-pill ${c.id === state.compareId ? "active" : ""}" data-compare-id="${escapeHtml(c.id)}">
          ${escapeHtml(c.label)}
        </button>
      `)
      .join("");

    $$("[data-compare-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.compareId = btn.dataset.compareId;
        renderCompareTabs();
        renderCompareScenario();
      });
    });
  }

  function renderCompareScenario() {
    const c = DATA.comparisons.find((x) => x.id === state.compareId) || DATA.comparisons[0];
    $("#compareBeforeImg").src = c.image;
    $("#compareAfterImg").src = c.image;
    $("#compareBeforeTag").textContent = c.beforeLabel;
    $("#compareAfterTag").textContent = c.afterLabel;
    $("#defectOverlay").className = `defect-overlay ${c.beforeClass}`;
    $("#compareServiceBadge").textContent = c.service;
    $("#compareVehicleTitle").textContent = c.vehicle;
    $("#compareNote").textContent = c.note;
    $("#compareMetrics").innerHTML = c.metrics
      .map((m) => `<div class="c-metric"><strong>${escapeHtml(m.value)}</strong><span>${escapeHtml(m.label)}</span></div>`)
      .join("");
    setSliderPosition(50);
  }

  let currentSliderPct = 50;
  function setSliderPosition(pct) {
    currentSliderPct = Math.max(4, Math.min(96, pct));
    $("#compareBeforeWrap").style.clipPath = `inset(0 ${100 - currentSliderPct}% 0 0)`;
    $("#compareDivider").style.left = `${currentSliderPct}%`;
    $("#compareHandle").setAttribute("aria-valuenow", String(Math.round(currentSliderPct)));
  }

  function initCompareSlider() {
    renderCompareTabs();
    renderCompareScenario();

    const frame = $("#compareFrame");
    const handle = $("#compareHandle");
    let dragging = false;

    const updateFromClientX = (clientX) => {
      const rect = frame.getBoundingClientRect();
      const pct = ((clientX - rect.left) / rect.width) * 100;
      setSliderPosition(pct);
    };

    frame.addEventListener("pointerdown", (e) => {
      dragging = true;
      frame.setPointerCapture(e.pointerId);
      updateFromClientX(e.clientX);
    });
    frame.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      updateFromClientX(e.clientX);
    });
    frame.addEventListener("pointerup", () => { dragging = false; });
    frame.addEventListener("pointercancel", () => { dragging = false; });

    handle.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") setSliderPosition(currentSliderPct - 5);
      if (e.key === "ArrowRight") setSliderPosition(currentSliderPct + 5);
    });
  }

  /* ----------------------------------------------------------------------
     Process, Gallery & Lightbox
  ---------------------------------------------------------------------- */
  function renderProcess() {
    $("#processGrid").innerHTML = DATA.processSteps
      .map((s) => `
        <article class="process-card reveal">
          <div class="process-num">${escapeHtml(s.num)}</div>
          <h3>${escapeHtml(s.title)}</h3>
          <p>${escapeHtml(s.desc)}</p>
        </article>
      `)
      .join("");
  }

  function renderGallery() {
    state.filteredGallery = state.galleryFilter === "All"
      ? [...DATA.gallery]
      : DATA.gallery.filter((g) => g.category === state.galleryFilter);

    $("#galleryGrid").innerHTML = state.filteredGallery
      .map((g, idx) => `
        <button type="button" class="gallery-item" data-open-lb="${idx}" aria-label="View ${escapeHtml(g.title)}">
          <img src="${escapeHtml(g.image)}" alt="${escapeHtml(g.title)}" loading="lazy" />
          <div class="gallery-overlay">
            <span class="gallery-cat">${escapeHtml(g.category)}</span>
            <span class="gallery-title">${escapeHtml(g.title)}</span>
            <span class="gallery-meta">${escapeHtml(g.hours)} • ${escapeHtml(g.product)}</span>
          </div>
        </button>
      `)
      .join("");

    $$("[data-open-lb]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.lightboxIndex = Number(btn.dataset.openLb);
        updateLightbox();
        openModal("lightboxModal");
      });
    });
  }

  function updateLightbox() {
    const item = state.filteredGallery[state.lightboxIndex];
    if (!item) return;
    $("#lbImg").src = item.image;
    $("#lbImg").alt = item.title;
    $("#lbCategory").textContent = item.category;
    $("#lbTitle").textContent = item.title;
    $("#lbVehicle").textContent = item.vehicle;
    $("#lbService").textContent = item.service;
    $("#lbHours").textContent = item.hours;
    $("#lbProduct").textContent = item.product;
    $("#lbNotes").textContent = item.notes;
  }

  function initGallery() {
    renderGallery();
    $$("#galleryFilters .filter-pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        $$("#galleryFilters .filter-pill").forEach((p) => p.classList.remove("active"));
        pill.classList.add("active");
        state.galleryFilter = pill.dataset.filter;
        renderGallery();
      });
    });

    $("#lbPrevBtn").addEventListener("click", () => {
      state.lightboxIndex = (state.lightboxIndex - 1 + state.filteredGallery.length) % state.filteredGallery.length;
      updateLightbox();
    });
    $("#lbNextBtn").addEventListener("click", () => {
      state.lightboxIndex = (state.lightboxIndex + 1) % state.filteredGallery.length;
      updateLightbox();
    });
  }

  /* ----------------------------------------------------------------------
     Service Areas, Memberships, Reviews, Aftercare & FAQ
  ---------------------------------------------------------------------- */
  function renderServiceAreas() {
    $("#serviceAreasGrid").innerHTML = DATA.brand.serviceAreas
      .map((a) => `<span class="area-badge">${escapeHtml(a)}</span>`)
      .join("");

    $$("[data-preselect-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.bookingMode = btn.dataset.preselectMode;
        if (state.bookingMode === "mobile") state.addOnIds.add("mobile");
        else state.addOnIds.delete("mobile");
        syncCalculatorAndBooking();
      });
    });
  }

  function renderMemberships() {
    const mult = state.billingMode === "annual" ? 0.85 : 1;
    $("#membershipsGrid").innerHTML = DATA.memberships
      .map((m) => {
        const price = Math.round(m.monthlyPrice * mult);
        return `
          <article class="member-card ${m.popular ? "popular" : ""}">
            <span class="pkg-badge">${m.popular ? "Most Popular" : "Flexible Plan"}</span>
            <h3>${escapeHtml(m.name)}</h3>
            <div class="member-price-row">
              <span class="member-price">${formatMoney(price)}</span>
              <span class="muted small">/ month${state.billingMode === "annual" ? " (billed annually)" : ""}</span>
            </div>
            <div class="member-visits">${escapeHtml(m.visits)}</div>
            <p class="muted small">${escapeHtml(m.idealFor)}</p>
            <ul class="check-list">
              ${m.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
            </ul>
            <a href="#booking" class="btn ${m.popular ? "btn-primary" : "btn-outline"} btn-full" data-club-btn="${escapeHtml(m.name)}">
              Join ${escapeHtml(m.name.split(" ")[0])} Club
            </a>
          </article>
        `;
      })
      .join("");

    $$("[data-club-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const notes = $("#bookNotes");
        const label = `Interested in ${btn.dataset.clubBtn} (${state.billingMode} billing).`;
        notes.value = notes.value ? `${notes.value}\n${label}` : label;
        showToast(`${btn.dataset.clubBtn} added to your booking notes.`);
      });
    });
  }

  function initMemberships() {
    renderMemberships();
    $$(".billing-toggle .toggle-opt").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$(".billing-toggle .toggle-opt").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.billingMode = btn.dataset.billing;
        renderMemberships();
      });
    });
  }

  function renderReviews() {
    $("#reviewsGrid").innerHTML = DATA.reviews
      .map((r) => `
        <article class="review-card reveal">
          <div class="review-top">
            <span class="review-stars" aria-label="${r.rating} out of 5 stars">${"★".repeat(r.rating)}</span>
            <span class="review-date">${escapeHtml(r.date)}</span>
          </div>
          <p class="review-quote">“${escapeHtml(r.quote)}”</p>
          <div class="review-author">
            <strong>${escapeHtml(r.name)}</strong>
            <span>${escapeHtml(r.vehicle)}</span>
            <span class="review-service">${escapeHtml(r.service)}</span>
          </div>
        </article>
      `)
      .join("");
  }

  function renderAftercare() {
    $("#aftercareTabs").innerHTML = DATA.aftercare
      .map((tab, i) => `
        <button type="button" class="aftercare-tab ${i === state.aftercareIndex ? "active" : ""}" data-aftercare="${i}">
          ${escapeHtml(tab.title)}
        </button>
      `)
      .join("");

    const active = DATA.aftercare[state.aftercareIndex];
    $("#aftercarePanel").innerHTML = `
      <h3>${escapeHtml(active.title)}</h3>
      <ul class="check-list">
        ${active.tips.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
      </ul>
    `;

    $$("[data-aftercare]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.aftercareIndex = Number(btn.dataset.aftercare);
        renderAftercare();
      });
    });
  }

  function renderFaq() {
    $("#faqList").innerHTML = DATA.faqs
      .map((f, idx) => `
        <div class="faq-item ${idx === 0 ? "open" : ""}">
          <button type="button" class="faq-trigger" aria-expanded="${idx === 0}">
            <span>${escapeHtml(f.q)}</span>
            <span class="faq-icon" aria-hidden="true">+</span>
          </button>
          <div class="faq-answer" ${idx === 0 ? "" : "hidden"}>${escapeHtml(f.a)}</div>
        </div>
      `)
      .join("");

    $$(".faq-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const item = btn.closest(".faq-item");
        const answer = item.querySelector(".faq-answer");
        const isOpen = item.classList.contains("open");
        item.classList.toggle("open", !isOpen);
        btn.setAttribute("aria-expanded", String(!isOpen));
        answer.hidden = isOpen;
      });
    });
  }

  /* ----------------------------------------------------------------------
     Gift Cards Interactive Builder
  ---------------------------------------------------------------------- */
  function initGiftCards() {
    const updatePreview = () => {
      $("#gcAmountDisplay").textContent = formatMoney(state.giftAmount);
      const name = $("#giftRecipient").value.trim();
      $("#gcRecipientDisplay").textContent = name || "Valued Guest";
    };

    $$("#giftAmounts .pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("#giftAmounts .pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.giftAmount = Number(btn.dataset.amount);
        $("#giftCustomAmount").value = "";
        updatePreview();
      });
    });

    $("#giftCustomAmount").addEventListener("input", (e) => {
      const val = Number(e.target.value);
      if (val >= 50) {
        $$("#giftAmounts .pill").forEach((b) => b.classList.remove("active"));
        state.giftAmount = Math.min(5000, val);
        updatePreview();
      }
    });

    $("#giftRecipient").addEventListener("input", updatePreview);

    $("#reserveGiftBtn").addEventListener("click", () => {
      const recipient = $("#giftRecipient").value.trim() || "Valued Guest";
      const notes = $("#bookNotes");
      const msg = `Gift Voucher Request: ${formatMoney(state.giftAmount)} for ${recipient}.`;
      notes.value = notes.value ? `${notes.value}\n${msg}` : msg;
      showToast(`Reserved ${formatMoney(state.giftAmount)} voucher preview for ${recipient}. Complete request below or call us!`);
      $("#contact").scrollIntoView({ behavior: "smooth" });
    });
  }

  /* ----------------------------------------------------------------------
     Booking Form, Summary, Persistence & .ics Export
  ---------------------------------------------------------------------- */
  function initBookingSelects() {
    $("#bookVehicleType").innerHTML = DATA.vehicleTypes
      .map((v) => `<option value="${escapeHtml(v.id)}">${escapeHtml(v.label)}</option>`)
      .join("");
    $("#bookPackage").innerHTML = DATA.packages
      .map((p) => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} (from ${formatMoney(p.basePrice)})</option>`)
      .join("");

    // Set default date to tomorrow
    const dateInput = $("#bookDate");
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const iso = tomorrow.toISOString().split("T")[0];
    dateInput.min = new Date().toISOString().split("T")[0];
    dateInput.value = iso;
  }

  function syncBookingControls() {
    $("#bookVehicleType").value = state.vehicleId;
    $("#bookPackage").value = state.packageId;

    $$("#bookingModeToggle .mode-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === state.bookingMode);
    });
    $("#mobileAddressField").hidden = state.bookingMode !== "mobile";

    $("#bookingAddonsChips").innerHTML = DATA.addOns
      .map((a) => {
        const active = state.addOnIds.has(a.id);
        return `<button type="button" class="addon-chip ${active ? "active" : ""}" data-chip-addon="${escapeHtml(a.id)}">${active ? "✓ " : "+ "}${escapeHtml(a.name)} (+${formatMoney(a.price)})</button>`;
      })
      .join("");

    $$("[data-chip-addon]").forEach((chip) => {
      chip.addEventListener("click", () => {
        const id = chip.dataset.chipAddon;
        if (state.addOnIds.has(id)) {
          state.addOnIds.delete(id);
          if (id === "mobile") state.bookingMode = "studio";
        } else {
          state.addOnIds.add(id);
          if (id === "mobile") state.bookingMode = "mobile";
        }
        syncCalculatorAndBooking();
      });
    });

    // Sticky Summary
    const est = computeEstimate();
    const rows = [
      `<div class="s-row"><span>Vehicle</span><span class="val">${escapeHtml(est.vehicle.label)}</span></div>`,
      `<div class="s-row"><span>${escapeHtml(est.pkg.name)}</span><span class="val">${formatMoney(est.packagePrice)}</span></div>`
    ];
    est.selectedAddOns.forEach((a) => {
      rows.push(`<div class="s-row"><span>${escapeHtml(a.name)}</span><span class="val">+${formatMoney(a.price)}</span></div>`);
    });
    if (state.bookingMode === "mobile" && !state.addOnIds.has("mobile")) {
      rows.push(`<div class="s-row"><span>Mobile Dispatch</span><span class="val">+$49</span></div>`);
    }
    rows.push(`<div class="s-row"><span>Location</span><span class="val">${state.bookingMode === "mobile" ? "Mobile Valet" : "In-Studio"}</span></div>`);
    $("#bookingSummaryRows").innerHTML = rows.join("");
    $("#summaryDuration").textContent = `Est. ${formatHours(est.hours)}`;
    $("#summaryTotal").textContent = formatMoney(est.total);
  }

  function initBookingForm() {
    initBookingSelects();
    syncBookingControls();

    $("#bookVehicleType").addEventListener("change", (e) => {
      state.vehicleId = e.target.value;
      syncCalculatorAndBooking();
    });
    $("#bookPackage").addEventListener("change", (e) => {
      state.packageId = e.target.value;
      syncCalculatorAndBooking();
    });

    $$("#bookingModeToggle .mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.bookingMode = btn.dataset.mode;
        if (state.bookingMode === "mobile") state.addOnIds.add("mobile");
        else state.addOnIds.delete("mobile");
        syncCalculatorAndBooking();
      });
    });

    $$("#timeSlots .slot-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        $$("#timeSlots .slot-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        state.bookingSlot = btn.dataset.slot;
      });
    });

    $("#clearAddOnsBtn").addEventListener("click", () => {
      state.addOnIds.clear();
      if (state.bookingMode === "mobile") state.bookingMode = "studio";
      syncCalculatorAndBooking();
      showToast("All add-ons cleared.");
    });

    $("#bookConfigBtn").addEventListener("click", () => {
      $("#booking").scrollIntoView({ behavior: "smooth" });
      setTimeout(() => $("#bookVehicleModel").focus(), 450);
    });

    $("#bookingForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const errEl = $("#bookingFormError");
      const model = $("#bookVehicleModel").value.trim();
      const name = $("#bookName").value.trim();
      const phone = $("#bookPhone").value.trim();
      const email = $("#bookEmail").value.trim();
      const date = $("#bookDate").value;
      const address = $("#bookMobileAddress").value.trim();

      if (!model || !name || !phone || !email || !date) {
        errEl.textContent = "Please complete all required fields marked with *.";
        errEl.hidden = false;
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        errEl.textContent = "Please enter a valid email address.";
        errEl.hidden = false;
        return;
      }
      if (state.bookingMode === "mobile" && !address) {
        errEl.textContent = "Please provide your street address for mobile valet service.";
        errEl.hidden = false;
        return;
      }
      errEl.hidden = true;

      const est = computeEstimate();
      const code = `APX-${Math.floor(1000 + Math.random() * 9000)}`;
      const booking = {
        code,
        createdAt: new Date().toISOString(),
        vehicleType: est.vehicle.label,
        vehicleModel: model,
        condition: $("#bookCondition").value,
        packageName: est.pkg.name,
        addOns: est.selectedAddOns.map((a) => a.name),
        mode: state.bookingMode === "mobile" ? "Mobile Valet" : "In-Studio Drop-Off",
        address: state.bookingMode === "mobile" ? address : DATA.brand.address,
        date,
        slot: state.bookingSlot,
        total: est.total,
        hours: formatHours(est.hours),
        name,
        phone,
        email,
        notes: $("#bookNotes").value.trim()
      };

      state.savedBookings.unshift(booking);
      state.lastConfirmedBooking = booking;
      saveBookings();
      openConfirmationModal(booking);
      $("#bookingForm").reset();
      initBookingSelects();
      syncBookingControls();
    });

    $("#downloadIcsBtn").addEventListener("click", downloadIcsInvite);
    $("#copyBookingBtn").addEventListener("click", () => {
      if (!state.lastConfirmedBooking) return;
      const b = state.lastConfirmedBooking;
      const text = `Apex Auto Studio Reservation (${b.code})\nService: ${b.packageName} (${b.vehicleType})\nVehicle: ${b.vehicleModel}\nDate: ${b.date} at ${b.slot}\nLocation: ${b.mode} — ${b.address}\nEstimated Total: ${formatMoney(b.total)}`;
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast("Booking summary copied to clipboard!"));
      } else {
        showToast("Summary ready — reference code " + b.code);
      }
    });
  }

  function openConfirmationModal(b) {
    $("#confirmCode").textContent = b.code;
    $("#confirmDetails").innerHTML = `
      <div class="s-row"><span class="muted">Vehicle</span><strong>${escapeHtml(b.vehicleModel)}</strong></div>
      <div class="s-row"><span class="muted">Package</span><strong>${escapeHtml(b.packageName)}</strong></div>
      <div class="s-row"><span class="muted">Add-Ons</span><span>${b.addOns.length ? escapeHtml(b.addOns.join(", ")) : "None"}</span></div>
      <div class="s-row"><span class="muted">Date &amp; Time</span><span class="mono">${escapeHtml(b.date)} • ${escapeHtml(b.slot)}</span></div>
      <div class="s-row"><span class="muted">Location</span><span>${escapeHtml(b.mode)}</span></div>
      <div class="s-row"><span class="muted">Estimated Total</span><strong class="mono gold">${formatMoney(b.total)} (${escapeHtml(b.hours)})</strong></div>
    `;
    openModal("confirmModal");
  }

  function downloadIcsInvite() {
    const b = state.lastConfirmedBooking;
    if (!b) return;
    const dateClean = b.date.replace(/-/g, "");
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Apex Auto Studio//Booking//EN",
      "BEGIN:VEVENT",
      `UID:${b.code}@apexautostudio.com`,
      `DTSTART:${dateClean}T090000`,
      `DTEND:${dateClean}T130000`,
      `SUMMARY:Apex Auto Studio — ${b.packageName} (${b.vehicleModel})`,
      `LOCATION:${b.address}`,
      `DESCRIPTION:Ref ${b.code} | ${b.mode} | Est Total ${formatMoney(b.total)}`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `apex-booking-${b.code}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Calendar invite (.ics) downloaded!");
  }

  function renderSavedBookings() {
    $("#savedBookingsCount").textContent = String(state.savedBookings.length);
    const container = $("#savedBookingsList");
    if (!state.savedBookings.length) {
      container.innerHTML = `<div class="empty-state"><p>No bookings saved yet.</p><p class="small">Submit an appointment request and it will appear right here.</p></div>`;
      return;
    }
    container.innerHTML = state.savedBookings
      .map((b, i) => `
        <article class="saved-booking-card">
          <div class="sb-top">
            <strong class="mono gold">${escapeHtml(b.code)}</strong>
            <span class="mono">${formatMoney(b.total)}</span>
          </div>
          <div><strong>${escapeHtml(b.packageName)}</strong></div>
          <div class="muted small">${escapeHtml(b.vehicleModel)} (${escapeHtml(b.vehicleType)})</div>
          <div class="muted small">${escapeHtml(b.date)} at ${escapeHtml(b.slot)} • ${escapeHtml(b.mode)}</div>
          <button type="button" class="sb-cancel" data-cancel-booking="${i}">Remove request</button>
        </article>
      `)
      .join("");

    $$("[data-cancel-booking]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.savedBookings.splice(Number(btn.dataset.cancelBooking), 1);
        saveBookings();
        showToast("Booking request removed.");
      });
    });
  }

  /* ----------------------------------------------------------------------
     Contact & Newsletter Forms
  ---------------------------------------------------------------------- */
  function initMiscForms() {
    $("#contactForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#contactName").value.trim();
      showToast(`Thanks ${name}! Our concierge will reach out within 30 minutes.`);
      e.target.reset();
    });

    $("#newsletterForm").addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Welcome to the Apex Club! Watch your inbox for seasonal offers.");
      e.target.reset();
    });
  }

  /* ----------------------------------------------------------------------
     Modal Management & Keyboard Accessibility
  ---------------------------------------------------------------------- */
  function openModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = false;
    el.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.hidden = true;
    el.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function initModals() {
    $$("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });
    $$(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        ["serviceModal", "lightboxModal", "confirmModal"].forEach((id) => closeModal(id));
      }
      if (!$("#lightboxModal").hidden) {
        if (e.key === "ArrowLeft") $("#lbPrevBtn").click();
        if (e.key === "ArrowRight") $("#lbNextBtn").click();
      }
    });
  }

  /* ----------------------------------------------------------------------
     Scroll Reveal Observer
  ---------------------------------------------------------------------- */
  function initReveal() {
    if (!("IntersectionObserver" in window)) {
      $$(".reveal").forEach((el) => el.classList.add("visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    $$(".reveal").forEach((el) => io.observe(el));
  }

  /* ----------------------------------------------------------------------
     Boot
  ---------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    $("#yearNow").textContent = String(new Date().getFullYear());
    initHeaderAndDrawers();
    initHero();
    renderPartners();
    initServiceFilters();
    renderServices();
    syncCalculatorAndBooking();
    initCompareSlider();
    renderProcess();
    initGallery();
    renderServiceAreas();
    initMemberships();
    renderReviews();
    renderAftercare();
    renderFaq();
    initGiftCards();
    initBookingForm();
    renderSavedBookings();
    initMiscForms();
    initModals();
    initReveal();
  });
})();
