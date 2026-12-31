/* Public Website, Booking Flow, and Account Views */
window.ZemenViewsPublic = {
  renderHome(state) {
    const t = window.ZemenI18n.t.bind(window.ZemenI18n);
    const C = window.ZemenComponents;
    const stations = window.ZemenData.stations;
    const routes = window.ZemenData.routes;
    const news = window.ZemenData.travelUpdates;

    const stationOptions = (selectedId) =>
      stations.map(s => `<option value="${s.id}" ${s.id === selectedId ? "selected" : ""}>${s.name}</option>`).join("");

    return `
      <section class="hero" aria-label="Zemen Bus Hero">
        <img class="hero__img" src="assets/hero-coach.jpg" alt="Modern green-and-white Zemen Bus coach on an Ethiopian highland highway">
        <div class="hero__overlay"></div>
        <div class="container hero__content">
          <h1 class="hero__title">${t("hero.headline")}</h1>
          <p class="hero__subtitle">${t("hero.sub")}</p>
        </div>
      </section>

      <section class="search-overlap" aria-label="Route Search">
        <div class="container">
          <form id="home-search-form" class="search-panel">
            <div class="search-panel__top">
              <h2 class="search-panel__title">${t("search.title")}</h2>
              <div class="trip-type-toggle" role="group" aria-label="Trip type">
                <button type="button" data-trip-type="oneway" class="${state.search.tripType === "oneway" ? "is-active" : ""}">${t("search.oneWay")}</button>
                <button type="button" data-trip-type="roundtrip" class="${state.search.tripType === "roundtrip" ? "is-active" : ""}">${t("search.roundTrip")}</button>
              </div>
            </div>

            <div class="search-grid">
              <div class="search-field">
                <label for="search-origin">${t("search.origin")}</label>
                <select id="search-origin" name="origin">${stationOptions(state.search.originId)}</select>
              </div>

              <button type="button" id="swap-stations-btn" class="swap-btn" title="Swap origin and destination" aria-label="Swap origin and destination">⇄</button>

              <div class="search-field">
                <label for="search-dest">${t("search.destination")}</label>
                <select id="search-dest" name="destination">${stationOptions(state.search.destinationId)}</select>
              </div>

              <div class="search-field">
                <label for="search-depart">${t("search.departDate")}</label>
                <input id="search-depart" type="date" value="${state.search.departDate}" required>
              </div>

              <div class="search-field" style="${state.search.tripType === "roundtrip" ? "" : "opacity:0.55;"}">
                <label for="search-return">${t("search.returnDate")}</label>
                <input id="search-return" type="date" value="${state.search.returnDate}" ${state.search.tripType === "roundtrip" ? "required" : "disabled"}>
              </div>

              <div class="search-field">
                <label for="search-pax">${t("search.passengers")}</label>
                <select id="search-pax">
                  ${[1,2,3,4,5].map(n => `<option value="${n}" ${state.search.passengers === n ? "selected" : ""}>${n}</option>`).join("")}
                </select>
              </div>

              <div>
                <button type="submit" class="btn btn-dark" style="height:44px;width:100%;">${t("search.cta")}</button>
              </div>
            </div>
          </form>

          <div class="notice-strip" role="region" aria-label="Service notices">
            <div class="notice-item">
              <span class="notice-badge notice-badge--info">INFO</span>
              <span>${t("alert.info")}</span>
            </div>
            <div class="notice-item">
              <span class="notice-badge notice-badge--warn">PASSPORT</span>
              <span>${t("alert.warn")}</span>
            </div>
            <div class="notice-item">
              <span class="notice-badge notice-badge--hold">60 MIN</span>
              <span>${t("alert.hold")}</span>
            </div>
          </div>
        </div>
      </section>

      <section class="section" aria-label="Passenger Services">
        <div class="container">
          <div class="service-grid">
            <article class="service-card" data-nav="booking">
              <div class="service-card__icon">${C.icon("ticket")}</div>
              <h3>${t("services.tickets")}</h3>
              <p>${t("services.ticketsDesc")}</p>
              <span class="service-card__arrow" aria-hidden="true">→</span>
            </article>
            <article class="service-card" data-nav="schedules">
              <div class="service-card__icon">${C.icon("clock")}</div>
              <h3>${t("services.schedules")}</h3>
              <p>${t("services.schedulesDesc")}</p>
              <span class="service-card__arrow" aria-hidden="true">→</span>
            </article>
            <article class="service-card" data-nav="routes">
              <div class="service-card__icon">${C.icon("mapPin")}</div>
              <h3>${t("services.stations")}</h3>
              <p>${t("services.stationsDesc")}</p>
              <span class="service-card__arrow" aria-hidden="true">→</span>
            </article>
            <article class="service-card" data-nav="luggage">
              <div class="service-card__icon">${C.icon("luggage")}</div>
              <h3>${t("services.luggage")}</h3>
              <p>${t("services.luggageDesc")}</p>
              <span class="service-card__arrow" aria-hidden="true">→</span>
            </article>
            <article class="service-card" data-nav="passenger">
              <div class="service-card__icon">${C.icon("support")}</div>
              <h3>${t("services.support")}</h3>
              <p>${t("services.supportDesc")}</p>
              <span class="service-card__arrow" aria-hidden="true">→</span>
            </article>
          </div>
        </div>
      </section>

      <section class="section" style="background:var(--zb-white);border-top:1px solid var(--zb-border);border-bottom:1px solid var(--zb-border);">
        <div class="container">
          <div class="section-header">
            <h2>${t("routes.title")}</h2>
            <p>${t("routes.subtitle")}</p>
          </div>
          <div class="card-grid-3">
            ${routes.map(r => `
              <article class="photo-card">
                <div class="photo-card__media">
                  <img src="${r.image}" alt="${r.name}">
                  <span class="photo-card__tag">${r.international ? "Cross-Border (Demo)" : "Domestic Express"}</span>
                </div>
                <div class="photo-card__body">
                  <h3>${r.name}</h3>
                  <p>${r.summary}</p>
                  <div class="photo-card__footer">
                    <strong>From ${C.formatEtb(r.baseFareEtb)}</strong>
                    <button type="button" class="btn btn-outline btn-sm" data-quick-route="${r.originId}|${r.destinationId}">${t("search.cta")}</button>
                  </div>
                </div>
              </article>
            `).join("")}
          </div>
        </div>
      </section>

      <section class="section">
        <div class="container">
          <div class="about-feature">
            <div class="about-feature__content">
              <h2>${t("about.title")}</h2>
              <p style="margin:0;opacity:0.94;">${t("about.body")}</p>
              <ul class="about-feature__list">
                <li>✓ ${t("about.b1")}</li>
                <li>✓ ${t("about.b2")}</li>
                <li>✓ ${t("about.b3")}</li>
                <li>✓ ${t("about.b4")}</li>
              </ul>
              <div>
                <button type="button" class="btn btn-outline" style="background:#fff;border-color:#fff;" data-nav="routes">${t("about.cta")}</button>
              </div>
            </div>
            <div class="about-feature__media">
              <img src="assets/about-passengers.jpg" alt="Ethiopian passengers boarding a Zemen Bus coach">
            </div>
          </div>
        </div>
      </section>

      <section class="section" style="padding-top:0;">
        <div class="container">
          <div class="section-header">
            <h2>${t("news.title")}</h2>
            <p>${t("news.subtitle")}</p>
          </div>
          <div class="card-grid-3">
            ${news.map(n => `
              <article class="photo-card">
                <div class="photo-card__media">
                  <img src="${n.image}" alt="${n.title}">
                  <span class="photo-card__tag">${n.tag} • ${n.date}</span>
                </div>
                <div class="photo-card__body">
                  <h3>${n.title}</h3>
                  <p>${n.summary}</p>
                </div>
              </article>
            `).join("")}
          </div>
        </div>
      </section>
    `;
  },

  renderBookingFlow(state) {
    const t = window.ZemenI18n.t.bind(window.ZemenI18n);
    const C = window.ZemenComponents;
    const b = state.booking;

    const steps = [
      { id: 1, label: t("book.step1") },
      { id: 2, label: t("book.step2") },
      { id: 3, label: t("book.step3") },
      { id: 4, label: t("book.step4") },
      { id: 5, label: t("book.step5") }
    ];

    const stepperHtml = `
      <div class="stepper" role="navigation" aria-label="Booking Progress">
        ${steps.map(s => `
          <div class="stepper__item ${b.step === s.id ? "is-active" : b.step > s.id ? "is-done" : ""}">
            ${s.label}
          </div>
        `).join("")}
      </div>
    `;

    let bodyHtml = "";

    if (b.step === 1) {
      const matching = window.ZemenData.trips.filter(tr =>
        tr.originId === state.search.originId && tr.destinationId === state.search.destinationId
      );
      bodyHtml = `
        <div class="panel">
          <div class="panel__header">
            <div>
              <h2>Available Trips: ${C.stationShort(state.search.originId)} → ${C.stationShort(state.search.destinationId)}</h2>
              <p style="margin:4px 0 0;font-size:var(--zb-text-xs);color:var(--zb-text-muted);">
                Date: ${state.search.departDate} • ${state.search.passengers} passenger(s) • ${state.search.tripType === "roundtrip" ? "Round-Trip" : "One-Way"}
              </p>
            </div>
            <button type="button" class="btn btn-ghost btn-sm" data-nav="home">Modify Search</button>
          </div>

          ${matching.length === 0 ? `
            <div class="alert alert--warn">
              <div>
                <strong>No scheduled trips found for this exact station pair in demo data.</strong>
                <div style="margin-top:4px;font-size:var(--zb-text-xs);">Try <strong>Addis Ababa → Hawassa</strong>, <strong>Addis Ababa → Bahir Dar</strong>, or <strong>Addis Ababa → Nairobi</strong>.</div>
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-quick-route="st-add|st-haw">Load Addis → Hawassa</button>
            </div>
          ` : matching.map(tr => {
            const availCount = 50 - tr.soldSeats.length - tr.heldSeats.length - tr.terminalBlockSeats.length;
            const isDisrupted = tr.status === "Disrupted";
            return `
              <div class="panel" style="margin-top:12px;border-left:4px solid ${isDisrupted ? "#f59e0b" : "var(--zb-green-primary)"};">
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px;">
                  <div>
                    <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                      <strong style="font-size:var(--zb-text-lg);">${tr.departTime} → ${tr.arriveTime}</strong>
                      <span class="badge ${isDisrupted ? "badge--warn" : "badge--success"}">${tr.status}</span>
                      ${tr.international ? `<span class="badge badge--info">Passport Required</span>` : ""}
                    </div>
                    <div style="font-size:var(--zb-text-xs);color:var(--zb-text-muted);margin-top:4px;">
                      ${C.stationName(tr.originId)} → ${C.stationName(tr.destinationId)}
                    </div>
                    ${tr.disruptionNote ? `<div style="font-size:var(--zb-text-xs);color:var(--zb-warn-text);margin-top:4px;">⚠ ${tr.disruptionNote}</div>` : ""}
                  </div>
                  <div style="text-align:right;">
                    <div style="font-size:var(--zb-text-xl);font-weight:800;color:var(--zb-green-forest);">${C.formatEtb(tr.fareEtb)}</div>
                    <div style="font-size:var(--zb-text-xs);color:var(--zb-text-muted);">${availCount} online seats left (10 terminal-reserved)</div>
                    <button type="button" class="btn btn-primary btn-sm" style="margin-top:8px;" data-select-trip="${tr.id}">Select Trip</button>
                  </div>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      `;
    } else if (b.step === 2) {
      const trip = window.ZemenData.trips.find(tr => tr.id === b.tripId) || window.ZemenData.trips[0];
      const paxCount = state.search.passengers;
      bodyHtml = `
        <div class="alert alert--info">
          <span><strong>Online Inventory Rule:</strong> Seats 41–50 are reserved for offline terminal sales and cannot be selected online. Select <strong>${paxCount}</strong> seat(s) to continue.</span>
          <span class="badge badge--info">${b.selectedSeats.length} / ${paxCount} Selected</span>
        </div>
        <div class="coach-layout">
          ${C.renderSeatMap(trip, b.selectedSeats, "online")}
          <aside class="panel">
            <div class="panel__header"><h3>Trip Summary</h3></div>
            <p style="margin:0 0 8px;font-size:var(--zb-text-sm);"><strong>${C.stationShort(trip.originId)} → ${C.stationShort(trip.destinationId)}</strong></p>
            <p style="margin:0 0 12px;font-size:var(--zb-text-xs);color:var(--zb-text-muted);">${trip.date} • ${trip.departTime} – ${trip.arriveTime}</p>
            <div style="margin-bottom:12px;">
              <strong>Selected Seats:</strong>
              <div>${b.selectedSeats.length ? b.selectedSeats.map(s => `<span class="badge badge--info" style="margin:2px;">Seat ${s}</span>`).join("") : "<span style='color:var(--zb-text-muted);font-size:var(--zb-text-xs);'>None yet</span>"}</div>
            </div>
            <div style="border-top:1px solid var(--zb-border);padding-top:12px;display:flex;justify-content:space-between;font-weight:700;">
              <span>Base Adult Fare</span>
              <span>${C.formatEtb(trip.fareEtb)} / seat</span>
            </div>
            <div style="margin-top:16px;display:flex;flex-direction:column;gap:8px;">
              <button type="button" id="btn-to-passengers" class="btn btn-primary" ${b.selectedSeats.length !== paxCount ? "disabled" : ""}>Continue to Passengers</button>
              <button type="button" class="btn btn-ghost btn-sm" data-book-step="1">← Back to Results</button>
            </div>
          </aside>
        </div>
      `;
    } else if (b.step === 3) {
      const trip = window.ZemenData.trips.find(tr => tr.id === b.tripId) || window.ZemenData.trips[0];
      bodyHtml = `
        <form id="passenger-details-form" class="panel">
          <div class="panel__header">
            <h2>Passenger Details</h2>
            <span class="badge badge--neutral">${b.selectedSeats.length} Seat(s): ${b.selectedSeats.join(", ")}</span>
          </div>
          <div class="alert alert--info">
            <span>Adults pay full fare (${C.formatEtb(trip.fareEtb)}). Children aged 5–12 receive <strong>20% off</strong> (${C.formatEtb(trip.fareEtb * 0.8)}). <em>Provisional Policy:</em> Infants under 5 require a guardian link; infant fare &amp; lap seating await launch confirmation.</span>
          </div>
          ${b.selectedSeats.map((seatNum, idx) => {
            const p = b.passengers[idx] || { name: "", phone: "", docType: "National ID", docNumber: "", category: "adult", passportExpiry: "" };
            return `
              <div class="panel" style="background:var(--zb-green-tint);margin-bottom:12px;">
                <h3 style="margin:0 0 12px;font-size:var(--zb-text-base);">Passenger ${idx + 1} — Seat ${seatNum}</h3>
                <div class="form-grid">
                  <div class="field">
                    <label for="pax-name-${idx}">Full Name *</label>
                    <input id="pax-name-${idx}" name="name_${idx}" required value="${p.name}" placeholder="e.g. Abebe Kebede">
                  </div>
                  <div class="field">
                    <label for="pax-phone-${idx}">Phone Number *</label>
                    <input id="pax-phone-${idx}" name="phone_${idx}" required value="${p.phone}" placeholder="+251 911 000 000">
                  </div>
                  <div class="field">
                    <label for="pax-cat-${idx}">Age Category *</label>
                    <select id="pax-cat-${idx}" name="cat_${idx}">
                      <option value="adult" ${p.category === "adult" ? "selected" : ""}>Adult (13+) — ${C.formatEtb(trip.fareEtb)} (21 kg luggage)</option>
                      <option value="child" ${p.category === "child" ? "selected" : ""}>Child (5–12, 20% off) — ${C.formatEtb(trip.fareEtb * 0.8)} (15 kg luggage)</option>
                      <option value="infant" ${p.category === "infant" ? "selected" : ""}>Infant (&lt;5, Guardian-linked — Policy Provisional)</option>
                    </select>
                  </div>
                  <div class="field">
                    <label for="pax-doc-${idx}">${trip.international ? "Passport Number *" : "ID or Passport Number *"}</label>
                    <input id="pax-doc-${idx}" name="doc_${idx}" required value="${p.docNumber}" placeholder="ET-0092817">
                  </div>
                  ${trip.international ? `
                    <div class="field">
                      <label for="pax-exp-${idx}">Passport Expiry *</label>
                      <input id="pax-exp-${idx}" type="date" name="exp_${idx}" required value="${p.passportExpiry || "2029-05-01"}">
                    </div>
                    <div class="field">
                      <label for="pax-img-${idx}">Passport Image Upload (Demo)</label>
                      <input id="pax-img-${idx}" type="file" accept="image/*">
                    </div>
                  ` : ""}
                </div>
              </div>
            `;
          }).join("")}
          <div style="display:flex;justify-content:space-between;gap:12px;margin-top:16px;">
            <button type="button" class="btn btn-ghost" data-book-step="2">← Back to Seats</button>
            <button type="submit" class="btn btn-primary">Hold Seats (60 min) &amp; Continue to Payment</button>
          </div>
        </form>
      `;
    } else if (b.step === 4) {
      const trip = window.ZemenData.trips.find(tr => tr.id === b.tripId) || window.ZemenData.trips[0];
      const total = b.passengers.reduce((sum, p) => sum + (p.category === "child" ? trip.fareEtb * 0.8 : trip.fareEtb), 0);
      bodyHtml = `
        <div class="panel">
          <div class="panel__header">
            <h2>Manual Payment Instructions</h2>
            <span class="badge ${b.holdExpired ? "badge--danger" : "badge--warn"}">
              ${b.holdExpired ? "✕ Hold Expired — Seats Released" : `⏳ Hold Active: ${b.holdMinutesLeft}:00 remaining`}
            </span>
          </div>
          ${b.holdExpired ? `
            <div class="alert alert--danger">
              <span>Your 1-hour unpaid seat hold expired. Please return to seat selection to claim available seats again.</span>
              <button type="button" class="btn btn-danger btn-sm" data-book-step="2">Reselect Seats</button>
            </div>
          ` : `
            <div class="alert alert--info">
              <span>Transfer <strong>${C.formatEtb(total)}</strong> using Telebirr or CBE and submit your transaction reference below. Finance staff manually verify transfers before issuing tickets. <em>(Review deadline policy pending confirmation.)</em></span>
            </div>
            <div class="form-grid" style="margin-bottom:16px;">
              <div class="panel" style="background:var(--zb-green-tint);">
                <h3 style="margin:0 0 8px;">Option A: Telebirr</h3>
                <p style="margin:0;font-size:var(--zb-text-sm);">Merchant ID: <strong>882190 (Zemen Bus)</strong></p>
                <p style="margin:4px 0 0;font-size:var(--zb-text-xs);color:var(--zb-text-muted);">Include booking ref <strong>${b.tempRef}</strong> in memo.</p>
              </div>
              <div class="panel" style="background:var(--zb-green-tint);">
                <h3 style="margin:0 0 8px;">Option B: CBE Bank Transfer</h3>
                <p style="margin:0;font-size:var(--zb-text-sm);">Account: <strong>1000294817263 (Zemen Bus PLC)</strong></p>
                <p style="margin:4px 0 0;font-size:var(--zb-text-xs);color:var(--zb-text-muted);">Submit CBE reference number below.</p>
              </div>
            </div>
            <form id="payment-submit-form" class="form-grid">
              <div class="field">
                <label for="pay-method">Payment Method</label>
                <select id="pay-method" name="method">
                  <option value="Telebirr">Telebirr</option>
                  <option value="CBE Transfer">CBE Bank Transfer</option>
                  <option value="Other Bank">Other Ethiopian Bank Transfer</option>
                </select>
              </div>
              <div class="field">
                <label for="pay-ref">Transfer Reference Number *</label>
                <input id="pay-ref" name="reference" required placeholder="e.g. TB-8392014" value="${b.paymentRef || ""}">
              </div>
              <div style="grid-column:1 / -1;display:flex;flex-wrap:wrap;justify-content:space-between;gap:12px;margin-top:8px;">
                <button type="button" id="sim-expire-hold" class="btn btn-ghost btn-sm">Simulate Hold Expiry</button>
                <button type="submit" class="btn btn-primary">Submit Payment Reference</button>
              </div>
            </form>
          `}
        </div>
      `;
    } else if (b.step === 5) {
      const trip = window.ZemenData.trips.find(tr => tr.id === b.tripId) || window.ZemenData.trips[0];
      const isPending = b.paymentStatus === "Pending Verification";
      bodyHtml = `
        <div class="panel">
          <div class="panel__header">
            <h2>${isPending ? "Payment Pending Finance Verification" : "Booking Confirmed — Official Ticket"}</h2>
            <span class="badge ${isPending ? "badge--warn" : "badge--success"}">${b.paymentStatus}</span>
          </div>
          ${isPending ? `
            <div class="alert alert--warn">
              <span>Your transfer reference <strong>${b.paymentRef}</strong> has been submitted for manual verification. Tickets and QR codes are issued once Finance approves the transfer.</span>
              <button type="button" id="sim-finance-approve" class="btn btn-primary btn-sm">Simulate Finance Approval →</button>
            </div>
          ` : `
            <div class="alert alert--success">
              <span>✓ Confirmed! Email delivery queued to passenger profile. Present the QR code below to the inspector at boarding.</span>
            </div>
            <div class="ticket-card">
              <div class="ticket-card__head">
                <div>
                  <strong>ZEMEN BUS — E-TICKET</strong>
                  <div style="font-size:var(--zb-text-xs);opacity:0.85;">Ref: ${b.tempRef} • ${b.paymentMethod} (${b.paymentRef})</div>
                </div>
                <span class="badge badge--success">CONFIRMED</span>
              </div>
              <div class="ticket-card__body">
                <div>
                  <h3 style="margin:0 0 6px;color:var(--zb-green-forest);">${C.stationShort(trip.originId)} → ${C.stationShort(trip.destinationId)}</h3>
                  <p style="margin:0 0 10px;font-size:var(--zb-text-sm);color:var(--zb-text-muted);">${trip.date} • Depart ${trip.departTime} • Arrive ${trip.arriveTime}</p>
                  ${b.passengers.map((p, i) => `
                    <div style="font-size:var(--zb-text-sm);margin-bottom:4px;">
                      <strong>${p.name}</strong> (${p.category}) — <strong>Seat ${b.selectedSeats[i]}</strong>
                    </div>
                  `).join("")}
                  <div style="margin-top:12px;display:flex;gap:8px;flex-wrap:wrap;">
                    <button type="button" class="btn btn-primary btn-sm" onclick="window.print()">Download / Print PDF</button>
                    <button type="button" class="btn btn-outline btn-sm" data-nav="passenger">Open Passenger Dashboard</button>
                  </div>
                </div>
                <div style="text-align:center;">
                  ${C.renderQrSvg(b.tempRef)}
                  <div style="font-size:0.7rem;color:var(--zb-text-muted);margin-top:4px;font-family:var(--zb-font-mono);">${b.tempRef}</div>
                </div>
              </div>
            </div>
          `}
        </div>
      `;
    }

    return `<section class="section"><div class="container">${stepperHtml}${bodyHtml}</div></section>`;
  },

  renderInfoPage(type) {
    const C = window.ZemenComponents;
    if (type === "routes") {
      return `
        <section class="section"><div class="container">
          <div class="panel">
            <div class="panel__header"><h2>Stations &amp; Launch Routes (Illustrative)</h2></div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Station</th><th>City</th><th>Country</th><th>Branch</th></tr></thead>
                <tbody>
                  ${window.ZemenData.stations.map(s => `<tr><td><strong>${s.name}</strong></td><td>${s.city}</td><td>${s.country}</td><td>${s.branchId}</td></tr>`).join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div></section>`;
    }
    if (type === "schedules") {
      return `
        <section class="section"><div class="container">
          <div class="panel">
            <div class="panel__header"><h2>Daily Dated Trips (Demo Inventory)</h2></div>
            <div class="table-wrap">
              <table class="data-table">
                <thead><tr><th>Route</th><th>Date</th><th>Departure</th><th>Fare</th><th>Status</th><th>Action</th></tr></thead>
                <tbody>
                  ${window.ZemenData.trips.map(tr => `
                    <tr>
                      <td><strong>${C.stationShort(tr.originId)} → ${C.stationShort(tr.destinationId)}</strong></td>
                      <td>${tr.date}</td>
                      <td>${tr.departTime}</td>
                      <td>${C.formatEtb(tr.fareEtb)}</td>
                      <td><span class="badge ${tr.status === "Disrupted" ? "badge--warn" : "badge--success"}">${tr.status}</span></td>
                      <td><button type="button" class="btn btn-primary btn-sm" data-select-trip="${tr.id}">Book</button></td>
                    </tr>`).join("")}
                </tbody>
              </table>
            </div>
          </div>
        </div></section>`;
    }
    return `
      <section class="section"><div class="container">
        <div class="panel">
          <div class="panel__header"><h2>Luggage &amp; Refund Policy Summary</h2></div>
          <div class="form-grid">
            <div class="panel" style="background:var(--zb-green-tint);">
              <h3>Luggage Allowance</h3>
              <ul>
                <li><strong>Adults (13+):</strong> 21 kg free</li>
                <li><strong>Children (5–12):</strong> 15 kg free</li>
                <li><strong>Excess Fee:</strong> 200 ETB per kg, weighed, tagged &amp; paid at station</li>
                <li><em>Provisional:</em> Infant luggage &amp; fractional kg rounding pending confirmation.</li>
              </ul>
            </div>
            <div class="panel" style="background:var(--zb-green-tint);">
              <h3>Cancellation &amp; Refund (Proposed Policy)</h3>
              <ul>
                <li><strong>&gt; 24 hours before departure:</strong> 100% refund</li>
                <li><strong>Within 24 hours before departure:</strong> 90% refund</li>
                <li><strong>After departure (not boarded):</strong> 50% refund</li>
                <li><strong>Boarded tickets:</strong> Non-refundable</li>
              </ul>
            </div>
          </div>
        </div>
      </div></section>`;
  },

  renderAuth(state) {
    return `
      <section class="section"><div class="container" style="max-width:480px;">
        <div class="panel">
          <div class="panel__header">
            <h2>${state.authMode === "register" ? "Create Passenger Account" : state.authMode === "recover" ? "Account Recovery" : "Sign In to Zemen Bus"}</h2>
          </div>
          <form id="auth-form" style="display:flex;flex-direction:column;gap:14px;">
            ${state.authMode === "register" ? `<div class="field"><label>Full Name</label><input required placeholder="Selamawit Bekele"></div>` : ""}
            <div class="field"><label>Email or Phone</label><input required placeholder="selamawit@example.et"></div>
            ${state.authMode !== "recover" ? `<div class="field"><label>Password</label><input type="password" required value="demo1234"></div>` : ""}
            <button type="submit" class="btn btn-primary">${state.authMode === "register" ? "Register" : state.authMode === "recover" ? "Send Reset Link" : "Sign In (Demo)"}</button>
          </form>
          <div style="margin-top:14px;display:flex;justify-content:space-between;font-size:var(--zb-text-xs);">
            <button type="button" class="btn btn-ghost btn-sm" data-auth-mode="login">Sign In</button>
            <button type="button" class="btn btn-ghost btn-sm" data-auth-mode="register">Create Account</button>
            <button type="button" class="btn btn-ghost btn-sm" data-auth-mode="recover">Forgot Password?</button>
          </div>
        </div>
      </div></section>
    `;
  }
};
