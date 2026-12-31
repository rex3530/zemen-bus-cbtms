# Zemen Bus CBTMS — Design Handoff

## Screens Ready for Kiro

All prototype screens below are **READY FOR KIRO** integration into `production/` (Next.js + TypeScript + Tailwind + Supabase).

| Screen Name | Route / View ID | Spec Requirement | Database Tables (`zemen-bus-database-blueprint.md`) | Interaction States Covered | Status |
|---|---|---|---|---|---|
| Public Homepage | `home` | R2, R3, R9 | `stations`, `routes`, `trips` | Default, language switch (`en`/`am`/`om`), one-way/round-trip toggle, station swap | **READY FOR KIRO** |
| Trip Search Results | `booking` (Step 1) | R2, R3 | `trips`, `routes`, `stations` | Results list, empty state (no trips), disrupted badge | **READY FOR KIRO** |
| 50-Seat Coach Selection | `booking` (Step 2) | R2, R3, R10 | `bus_seats`, `seat_allocations`, `offline_block_seats` | Available (`○`), Selected (`✓`), Held (`⏳`), Sold (`✕`), Terminal-Reserved 41–50 (`T`) | **READY FOR KIRO** |
| Passenger Details | `booking` (Step 3) | R3, R4 | `passengers`, `passenger_documents`, `ticket_items` | Adult, Child 5–12 (20% off), Infant (provisional), International passport fields & upload | **READY FOR KIRO** |
| Manual Payment & Hold | `booking` (Step 4) | R3, R4 | `payments`, `bookings` | 60-min hold active, hold expired error & reset, Telebirr/CBE reference validation | **READY FOR KIRO** |
| Pending Verification & E-Ticket | `booking` (Step 5) | R4 | `payments`, `tickets`, `notifications` | Pending finance verification, confirmed E-ticket with QR SVG & print/PDF | **READY FOR KIRO** |
| Stations, Schedules & Policies | `routes`, `schedules`, `luggage` | R1, R2, R6, R7 | `stations`, `schedules`, `trips` | Data tables, luggage & provisional refund rules | **READY FOR KIRO** |
| Account Entry | `auth` | R1 | `profiles` | Sign In, Register, Password Recovery | **READY FOR KIRO** |
| Passenger Dashboard | `passenger` | R5, R6, R9 | `bookings`, `booking_legs`, `refunds`, `transfers`, `notifications` | Upcoming trips, per-leg cancellation preview, disruption replacement offer (accept/decline) | **READY FOR KIRO** |
| Staff: Admin Overview | `staff` (`admin`) | R1, R8 | `branches`, `bookings`, `expenses` | KPI cards, branch performance comparison | **READY FOR KIRO** |
| Staff: Operations & Fleet | `staff` (`ops`) | R2, R5 | `buses`, `maintenance`, `drivers`, `trips` | Maintenance lock notice, trip disruption toggle | **READY FOR KIRO** |
| Staff: Ticket Agent POS | `staff` (`agent`) | R3, R4, R10 | `seat_allocations`, `payments`, `shifts` | Terminal seat sale (41–50), cash shift total | **READY FOR KIRO** |
| Staff: Finance Queue | `staff` (`finance`) | R4, R6 | `payments`, `refunds` | Verify / Reject manual transfers | **READY FOR KIRO** |
| Staff: Inspector & Luggage | `staff` (`inspector`) | R5, R7 | `boardings`, `luggage` | QR/ref boarding, duplicate-scan block, luggage 21/15 kg + 200 ETB/kg calculator | **READY FOR KIRO** |
| Staff: Driver Trip Status | `staff` (`driver`) | R5 | `trips` | Manual status transitions (`Scheduled` → `Boarding` → `Departed` → `Arrived`) | **READY FOR KIRO** |
| Staff: Branch Manager | `staff` (`manager`) | R8 | `shifts`, `attendance`, `expenses`, `cash_reconciliations` | Cash variance flag, expense approval | **READY FOR KIRO** |
| Staff: Reports & Export | `staff` (`reports`) | R8 | `bookings`, `payments`, `refunds`, `expenses` | Summary table, PDF print, CSV/Excel export | **READY FOR KIRO** |
| Offline Terminal View | `offline` | R10 | `offline_blocks`, `offline_block_seats`, `offline_events` | Online/Offline toggle, 10-seat block (41–50), local event queue, idempotent sync, outage trip-change conflict review | **READY FOR KIRO** |

## Design Tokens & Reusable Components

- **Tokens:** Defined in [tokens.css](file:///c:/Users/Konto/Desktop/transport/design-prototype/styles/tokens.css) and documented in [DESIGN-SYSTEM.md](file:///c:/Users/Konto/Desktop/transport/design-prototype/DESIGN-SYSTEM.md) (`--zb-green-forest: #075534`, `--zb-green-primary: #087B48`, `--zb-green-accent: #159653`, `--zb-green-pale: #EAF6EE`, `--zb-text-dark: #173529`, Ethiopic `line-height: 1.68`).
- **Reusable Components:** `window.ZemenComponents` in [components.js](file:///c:/Users/Konto/Desktop/transport/design-prototype/js/components.js):
  - `renderSeatMap(trip, selectedSeats, mode)` — 50-seat layout supporting `online` and `terminal` modes.
  - `renderQrSvg(seedText)` — Deterministic QR SVG generator.
  - `formatEtb(amount)` — ETB currency formatter.
  - `stationName(id)` / `stationShort(id)` — Station lookup helpers.
  - `icon(name)` — Inline green-compatible SVG icon set.
- **Reusable Assets:**
  - `assets/zemen-bus-logo.svg`
  - `assets/hero-coach.jpg`, `assets/route-hawassa.jpg`, `assets/about-passengers.jpg`
  - `js/i18n.js` — English, Amharic (`am`), and Afaan Oromo (`om`) dictionary (**flagged `NEEDS_NATIVE_REVIEW`**).

## Provisional Policies & Outstanding Launch Decisions

The following policies are **visibly marked provisional** in the prototype and must be confirmed before enabling in production:

1. **Infant Fare & Lap Seating (R3):** Whether infants under 5 pay a fare, share a guardian seat, or have capacity limits.
2. **Infant Luggage Allowance & Fractional Weight Rounding (R7):** How fractional excess kg (e.g., 21.4 kg) rounds and what allowance infants receive.
3. **Payment Review Deadline (R3/R4):** How long a seat remains held after a passenger submits a manual Telebirr/CBE reference for Finance review.
4. **Exact 24-Hour Refund Boundary & Company-Cancellation Policy (R5/R6):** Proposed 100% (>24h) / 90% (<=24h) / 50% (after departure, unboarded) schedule and full refund on declined disruption replacements.
5. **Passport Image Retention (R4):** Retention period (`retention_until`) for uploaded international passport images.
6. **Launch Corridors:** Confirmation of the three neighboring countries and initial domestic/international routes.
