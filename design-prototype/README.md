# Zemen Bus CBTMS — UI/UX Frontend Prototype

Interactive HTML, CSS, and JavaScript prototype for **Zemen Bus** (Cross-Country Bus Transportation Management System) operating in Ethiopia and three neighboring countries.

## How to Run Locally

Option 1 — Using Python (recommended):
```bash
cd design-prototype
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

Option 2 — Using Node.js:
```bash
npx serve design-prototype
```

Option 3 — Direct file open:
Open `design-prototype/index.html` directly in a modern browser (all scripts use standard global modules with no bundler or CORS requirement).

## Screen Inventory

1. **Public Homepage (`home`)** — Slim forest-green utility bar with language selector (`ENG`, `አማ`, `ORM`), white navigation bar with Zemen Bus logo, scenic coach hero, overlapping green route-search panel, service notice strip, 5 icon service cards, 3 popular route cards, About Zemen Bus feature, travel updates (demo content), and dark-green footer.
2. **Booking Flow (`booking`, Steps 1–5)**
   - Step 1: Trip search results with ETB fares, seat counts, and disruption notices.
   - Step 2: Interactive 50-seat coach map (seats 41–50 locked for terminal offline block).
   - Step 3: Passenger details with Adult, Child (5–12, 20% off), and Infant (provisional) categories + international passport fields.
   - Step 4: Manual payment instructions (Telebirr / CBE) with 60-minute hold countdown, hold-expiry simulation, and transfer reference submission.
   - Step 5: Pending finance verification state and confirmed E-Ticket with deterministic QR SVG & print/PDF action.
3. **Public Info Screens (`routes`, `schedules`, `luggage`)** — Stations table, dated trips timetable, luggage & proposed refund policies.
4. **Account Entry (`auth`)** — Sign in, registration, and password recovery.
5. **Passenger Dashboard (`passenger`)** — Upcoming bookings, reminder status, per-leg cancellation preview (proposed refund rules), disruption replacement-trip offer (accept/decline with company-covered fare difference).
6. **Staff Workspace (`staff`)** — Role-switched sidebar for:
   - Administrator Overview
   - Operations & Fleet (maintenance lock & disruption toggle)
   - Ticket Agent Terminal Sale (seats 41–50 + cash shift total)
   - Finance Queue (manual transfer verification)
   - Inspector (QR boarding + duplicate scan block + luggage 21/15 kg & 200 ETB/kg calculator)
   - Driver (manual trip status updates, no GPS)
   - Branch Manager (cash reconciliation variance & expense approvals)
   - Reports (CSV/Excel & PDF print export)
7. **Offline Terminal View (`offline`)** — Online/offline outage simulation, 10-seat allocated block, local cash sale queue, idempotent sync, and trip-change conflict review.
