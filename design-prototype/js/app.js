/* Zemen Bus CBTMS — Application State & Router */
window.ZemenState = {
  lang: "en",
  view: "home",
  authMode: "login",
  mobileMenuOpen: false,
  search: {
    tripType: "oneway",
    originId: "st-add",
    destinationId: "st-haw",
    departDate: "2027-01-05",
    returnDate: "2027-01-08",
    passengers: 1
  },
  booking: {
    step: 1,
    tripId: "trp-1001",
    selectedSeats: [],
    passengers: [],
    tempRef: "ZMN-9042",
    paymentMethod: "Telebirr",
    paymentRef: "",
    paymentStatus: "Pending Verification",
    holdMinutesLeft: 59,
    holdExpired: false
  },
  passengerBookings: JSON.parse(JSON.stringify(window.ZemenData.sampleBookings)),
  cancelPreview: null,
  staffRole: "admin",
  financeQueue: JSON.parse(JSON.stringify(window.ZemenData.financeQueue)),
  expenses: JSON.parse(JSON.stringify(window.ZemenData.expenses)),
  agentSelectedSeats: [],
  agentShiftCash: 24000,
  driverStatus: "Scheduled",
  inspectorMsg: null,
  boardedTickets: new Set(),
  luggageResult: null,
  offline: {
    isOffline: true,
    lastSync: "13:45 EAT",
    selectedSeats: [],
    tripConflict: true,
    events: [
      { id: "EVT-LOC-001", type: "CASH_SALE (Unsynced)", seat: 41 },
      { id: "EVT-LOC-002", type: "BOARDING (Unsynced)", seat: 14 }
    ]
  }
};

window.ZemenApp = {
  init() {
    this.render();
    document.addEventListener("click", (e) => this.handleClick(e));
    document.addEventListener("submit", (e) => this.handleSubmit(e));
    document.addEventListener("change", (e) => this.handleChange(e));
  },

  setView(view) {
    window.ZemenState.view = view;
    window.ZemenState.mobileMenuOpen = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
    this.render();
  },

  handleChange(e) {
    if (e.target.id === "lang-select") {
      window.ZemenState.lang = e.target.value;
      document.documentElement.lang = e.target.value;
      this.render();
    }
  },

  handleClick(e) {
    const t = e.target.closest("[data-nav], [data-trip-type], [data-quick-route], [data-select-trip], [data-seat], [data-book-step], [data-auth-mode], [data-staff-role], [data-fin-action], [data-driver-status], [data-approve-exp], [data-preview-cancel], [data-disruption-decision], [data-toggle-disrupt], #swap-stations-btn, #btn-to-passengers, #sim-expire-hold, #sim-finance-approve, #mobile-menu-btn, #confirm-cancel-leg, #dismiss-cancel-leg, #toggle-offline-btn, #sync-offline-btn, #resolve-conflict-btn, #export-csv-btn");
    if (!t) return;

    const S = window.ZemenState;

    if (t.id === "mobile-menu-btn") {
      S.mobileMenuOpen = !S.mobileMenuOpen;
      this.render();
      return;
    }

    if (t.dataset.nav) {
      if (t.dataset.nav === "booking") {
        S.booking.step = 1;
      }
      this.setView(t.dataset.nav);
      return;
    }

    if (t.dataset.tripType) {
      S.search.tripType = t.dataset.tripType;
      this.render();
      return;
    }

    if (t.id === "swap-stations-btn") {
      const tmp = S.search.originId;
      S.search.originId = S.search.destinationId;
      S.search.destinationId = tmp;
      this.render();
      return;
    }

    if (t.dataset.quickRoute) {
      const [orig, dest] = t.dataset.quickRoute.split("|");
      S.search.originId = orig;
      S.search.destinationId = dest;
      S.booking.step = 1;
      this.setView("booking");
      return;
    }

    if (t.dataset.selectTrip) {
      S.booking.tripId = t.dataset.selectTrip;
      S.booking.selectedSeats = [];
      S.booking.holdExpired = false;
      S.booking.step = 2;
      this.setView("booking");
      return;
    }

    if (t.dataset.seat) {
      const num = Number(t.dataset.seat);
      if (S.view === "booking") {
        const idx = S.booking.selectedSeats.indexOf(num);
        if (idx >= 0) S.booking.selectedSeats.splice(idx, 1);
        else if (S.booking.selectedSeats.length < S.search.passengers) S.booking.selectedSeats.push(num);
      } else if (S.view === "staff" && S.staffRole === "agent") {
        const idx = S.agentSelectedSeats.indexOf(num);
        if (idx >= 0) S.agentSelectedSeats.splice(idx, 1);
        else S.agentSelectedSeats = [num];
      } else if (S.view === "offline") {
        const idx = S.offline.selectedSeats.indexOf(num);
        if (idx >= 0) S.offline.selectedSeats.splice(idx, 1);
        else S.offline.selectedSeats = [num];
      }
      this.render();
      return;
    }

    if (t.id === "btn-to-passengers") {
      S.booking.step = 3;
      this.render();
      return;
    }

    if (t.dataset.bookStep) {
      S.booking.step = Number(t.dataset.bookStep);
      this.render();
      return;
    }

    if (t.id === "sim-expire-hold") {
      S.booking.holdExpired = true;
      this.render();
      return;
    }

    if (t.id === "sim-finance-approve") {
      S.booking.paymentStatus = "Confirmed";
      this.render();
      return;
    }

    if (t.dataset.authMode) {
      S.authMode = t.dataset.authMode;
      this.render();
      return;
    }

    if (t.dataset.staffRole) {
      S.staffRole = t.dataset.staffRole;
      this.render();
      return;
    }

    if (t.dataset.finAction) {
      const [id, status] = t.dataset.finAction.split("|");
      const item = S.financeQueue.find(f => f.id === id);
      if (item) item.status = status;
      this.render();
      return;
    }

    if (t.dataset.driverStatus) {
      S.driverStatus = t.dataset.driverStatus;
      this.render();
      return;
    }

    if (t.dataset.approveExp) {
      const exp = S.expenses.find(x => x.id === t.dataset.approveExp);
      if (exp) exp.status = "Approved";
      this.render();
      return;
    }

    if (t.dataset.toggleDisrupt) {
      const tr = window.ZemenData.trips.find(x => x.id === t.dataset.toggleDisrupt);
      if (tr) tr.status = tr.status === "Disrupted" ? "Scheduled" : "Disrupted";
      this.render();
      return;
    }

    if (t.dataset.previewCancel) {
      const [bkId, legId] = t.dataset.previewCancel.split("|");
      const bk = S.passengerBookings.find(b => b.id === bkId);
      const leg = bk?.legs.find(l => l.id === legId);
      if (leg) {
        const rate = leg.hoursToDepart > 24 ? 100 : 90;
        S.cancelPreview = {
          bkId, legId,
          legLabel: leg.label,
          amountEtb: leg.amountEtb,
          rate,
          refundEtb: Math.round(leg.amountEtb * (rate / 100))
        };
        this.render();
      }
      return;
    }

    if (t.id === "confirm-cancel-leg" && S.cancelPreview) {
      const bk = S.passengerBookings.find(b => b.id === S.cancelPreview.bkId);
      const leg = bk?.legs.find(l => l.id === S.cancelPreview.legId);
      if (leg) leg.status = "Cancelled";
      S.cancelPreview = null;
      this.render();
      return;
    }

    if (t.id === "dismiss-cancel-leg") {
      S.cancelPreview = null;
      this.render();
      return;
    }

    if (t.dataset.disruptionDecision) {
      const [bkId, decision] = t.dataset.disruptionDecision.split("|");
      const bk = S.passengerBookings.find(b => b.id === bkId);
      if (bk?.disruptionOffer) bk.disruptionOffer.decision = decision;
      this.render();
      return;
    }

    if (t.id === "toggle-offline-btn") {
      S.offline.isOffline = !S.offline.isOffline;
      this.render();
      return;
    }

    if (t.id === "resolve-conflict-btn") {
      S.offline.tripConflict = false;
      this.render();
      return;
    }

    if (t.id === "sync-offline-btn") {
      S.offline.events = [];
      S.offline.lastSync = "Just now (Idempotent Sync OK)";
      this.render();
      return;
    }

    if (t.id === "export-csv-btn") {
      const csv = "Branch,Revenue_ETB,Refunds_ETB,Expenses_ETB\nAddis Ababa,112000,3600,30900\nHawassa,48500,0,8200\nBahir Dar,24000,1550,6400\n";
      const blob = new Blob([csv], { type: "text/csv" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "zemen-bus-report-demo.csv";
      a.click();
    }
  },

  handleSubmit(e) {
    e.preventDefault();
    const S = window.ZemenState;
    const form = e.target;

    if (form.id === "home-search-form") {
      S.search.originId = form.querySelector("#search-origin").value;
      S.search.destinationId = form.querySelector("#search-dest").value;
      S.search.departDate = form.querySelector("#search-depart").value;
      S.search.passengers = Number(form.querySelector("#search-pax").value);
      S.booking.step = 1;
      this.setView("booking");
      return;
    }

    if (form.id === "passenger-details-form") {
      const fd = new FormData(form);
      S.booking.passengers = S.booking.selectedSeats.map((_, idx) => ({
        name: fd.get(`name_${idx}`),
        phone: fd.get(`phone_${idx}`),
        category: fd.get(`cat_${idx}`),
        docNumber: fd.get(`doc_${idx}`),
        passportExpiry: fd.get(`exp_${idx}`) || ""
      }));
      S.booking.step = 4;
      this.render();
      return;
    }

    if (form.id === "payment-submit-form") {
      const fd = new FormData(form);
      S.booking.paymentMethod = fd.get("method");
      S.booking.paymentRef = fd.get("reference");
      S.booking.paymentStatus = "Pending Verification";
      S.booking.step = 5;
      this.render();
      return;
    }

    if (form.id === "auth-form") {
      this.setView("passenger");
      return;
    }

    if (form.id === "agent-sale-form") {
      const seat = S.agentSelectedSeats[0];
      const cat = new FormData(form).get("cat");
      const price = cat === "child" ? 1600 : 2000;
      window.ZemenData.trips[0].soldSeats.push(seat);
      S.agentShiftCash += price;
      S.agentSelectedSeats = [];
      this.render();
      return;
    }

    if (form.id === "inspector-board-form") {
      const ref = new FormData(form).get("ticketRef").trim();
      if (S.boardedTickets.has(ref)) {
        S.inspectorMsg = { type: "error", text: `Duplicate Scan Blocked: ${ref} was already boarded.` };
      } else {
        S.boardedTickets.add(ref);
        S.inspectorMsg = { type: "success", text: `✓ Boarding recorded once for ${ref}.` };
      }
      this.render();
      return;
    }

    if (form.id === "luggage-form") {
      const fd = new FormData(form);
      const allow = Number(fd.get("cat"));
      const wt = Number(fd.get("weight"));
      const excess = Math.max(0, wt - allow);
      const fee = excess * 200;
      S.luggageResult = `Tag #TAG-${Math.floor(1000 + Math.random() * 9000)}: ${wt} kg measured (${allow} kg free). Excess: ${excess} kg → ${window.ZemenComponents.formatEtb(fee)} station fee.`;
      this.render();
      return;
    }

    if (form.id === "offline-sale-form") {
      const seat = S.offline.selectedSeats[0];
      window.ZemenData.trips[0].soldSeats.push(seat);
      S.offline.events.push({ id: `EVT-LOC-00${S.offline.events.length + 1}`, type: "CASH_SALE (Unsynced)", seat });
      S.offline.selectedSeats = [];
      this.render();
    }
  },

  render() {
    const S = window.ZemenState;
    const t = window.ZemenI18n.t.bind(window.ZemenI18n);
    const langs = window.ZemenI18n.meta.languages;
    const activeLangObj = langs.find(l => l.code === S.lang);

    document.getElementById("app").innerHTML = `
      <div class="utility-bar">
        <div class="container utility-bar__inner">
          <div class="utility-bar__links">
            <button type="button" class="util-link" data-nav="routes">${t("util.stations")}</button>
            <span>${t("util.support")}</span>
            <span class="demo-pill">${t("util.demoTag")}</span>
            ${activeLangObj?.reviewStatus === "NEEDS_NATIVE_REVIEW" ? `<span class="demo-pill">Translation: Native Review Pending</span>` : ""}
          </div>
          <div class="utility-bar__right">
            <label for="lang-select" class="sr-only">Language</label>
            <select id="lang-select" class="lang-select" aria-label="Select language">
              ${langs.map(l => `<option value="${l.code}" ${l.code === S.lang ? "selected" : ""}>${l.label}</option>`).join("")}
            </select>
          </div>
        </div>
      </div>

      <header class="site-header">
        <div class="container navbar">
          <a href="#home" class="brand-logo" data-nav="home" aria-label="Zemen Bus Home">
            <img src="assets/zemen-bus-logo.svg" alt="Zemen Bus">
          </a>

          <ul class="nav-links ${S.mobileMenuOpen ? "is-open" : ""}" id="primary-nav">
            <li><button type="button" class="nav-btn ${S.view === "home" ? "is-active" : ""}" data-nav="home">${t("nav.home")}</button></li>
            <li><button type="button" class="nav-btn ${S.view === "routes" ? "is-active" : ""}" data-nav="routes">${t("nav.routes")}</button></li>
            <li><button type="button" class="nav-btn ${S.view === "schedules" ? "is-active" : ""}" data-nav="schedules">${t("nav.schedules")}</button></li>
            <li><button type="button" class="nav-btn ${S.view === "luggage" ? "is-active" : ""}" data-nav="luggage">${t("nav.luggage")}</button></li>
            <li><button type="button" class="nav-btn ${S.view === "passenger" ? "is-active" : ""}" data-nav="passenger">${t("nav.passenger")}</button></li>
            <li><button type="button" class="nav-btn ${S.view === "staff" ? "is-active" : ""}" data-nav="staff">${t("nav.staff")}</button></li>
            <li><button type="button" class="nav-btn ${S.view === "offline" ? "is-active" : ""}" data-nav="offline">${t("nav.offline")}</button></li>
          </ul>

          <div class="nav-actions">
            <button type="button" class="btn btn-outline btn-sm" data-nav="auth">${t("nav.signin")}</button>
            <button type="button" id="mobile-menu-btn" class="mobile-menu-btn" aria-expanded="${S.mobileMenuOpen}" aria-controls="primary-nav">☰ Menu</button>
          </div>
        </div>
      </header>

      <main id="main-content">
        ${S.view === "home" ? window.ZemenViewsPublic.renderHome(S)
          : S.view === "booking" ? window.ZemenViewsPublic.renderBookingFlow(S)
          : S.view === "routes" || S.view === "schedules" || S.view === "luggage" ? window.ZemenViewsPublic.renderInfoPage(S.view)
          : S.view === "auth" ? window.ZemenViewsPublic.renderAuth(S)
          : S.view === "passenger" ? window.ZemenViewsDashboards.renderPassenger(S)
          : S.view === "staff" ? window.ZemenViewsDashboards.renderStaff(S)
          : window.ZemenViewsDashboards.renderOffline(S)}
      </main>

      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <h4 style="color:#fff;font-size:var(--zb-text-lg);text-transform:none;">Zemen Bus</h4>
              <p style="font-size:var(--zb-text-sm);opacity:0.88;">Cross-Country Bus Transportation Management System (CBTMS) — Interactive UI/UX Prototype.</p>
            </div>
            <div>
              <h4>Passenger Services</h4>
              <ul>
                <li><button type="button" data-nav="home">Book a Ticket</button></li>
                <li><button type="button" data-nav="schedules">Daily Schedules</button></li>
                <li><button type="button" data-nav="luggage">Luggage &amp; Refunds</button></li>
              </ul>
            </div>
            <div>
              <h4>Dashboards</h4>
              <ul>
                <li><button type="button" data-nav="passenger">Passenger Dashboard</button></li>
                <li><button type="button" data-nav="staff">Staff Workspace</button></li>
                <li><button type="button" data-nav="offline">Offline Terminal</button></li>
              </ul>
            </div>
            <div>
              <h4>Contact (Demo)</h4>
              <ul>
                <li>Lam Beret Terminal, Addis Ababa</li>
                <li>+251 11 555 0190</li>
                <li>support@zemenbus.example.et</li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>${t("footer.rights")}</span>
            <span>All prices in ETB • Demo Data Only</span>
          </div>
        </div>
      </footer>
    `;
  }
};

document.addEventListener("DOMContentLoaded", () => window.ZemenApp.init());
