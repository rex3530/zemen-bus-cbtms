# Zemen Bus UI/UX brief

## Visual reference

Use `outputs/zemen-bus-layout-reference.png` as the homepage composition reference. Follow its visual rhythm while applying Zemen Bus branding, original copy and the supplied logo. Replace yellow accents with green and retain white surfaces.

### Homepage layout

1. A slim utility bar for company information, customer service and language selection, followed by a white navigation bar with the Zemen Bus logo and account access.
2. A wide photographic hero featuring a long-distance coach on a scenic Ethiopian road. Place a short, readable white headline over a darkened part of the image.
3. A prominent green route-search panel overlapping the bottom of the hero. Include origin, destination, date, passengers, one-way/round-trip options and a clear search action. Stack fields on mobile.
4. A row of compact white service cards with green line icons for tickets, schedules, stations, luggage and customer support.
5. A popular routes section with three photographic cards, route names, brief descriptions and a search action.
6. A green-and-white About Zemen Bus feature with a passenger or coach photograph and a company-information action.
7. A travel updates section with image cards for service announcements. Label example announcements as demo content.
8. A responsive dark-green footer with company details, useful links and contact information.

The reference is for layout and visual hierarchy. Use original Zemen Bus content and imagery with appropriate usage rights. Do not add mobile-app store badges unless a real app exists. Staff and passenger dashboards retain their practical workspace layouts.

## Product direction

Create a clear, welcoming travel experience for passengers and an efficient workspace for terminal and company staff. Use the supplied Zemen Bus logo. Suggested starting colors are forest green #075534, primary green #087B48, accent green #159653, pale green #EAF6EE, white #FFFFFF and dark text #173529. Check contrast for each actual foreground/background pairing. Use a clean sans-serif with Ethiopic script support and test Amharic line heights.

Use green for primary actions, neutral surfaces for information, and distinct warning and error treatments. Use consistent spacing, rounded cards, readable tables and clear labels. Design for keyboard use, small screens and low-bandwidth connections.

## Public website

- Homepage with navigation, logo, trip search, one-way/round-trip toggle, date selection, passenger counts, popular routes and language selection.
- Search results with departure and arrival stations, local times, fare in ETB, availability and trip selection.
- Trip details and 50-seat layout with available, selected, held, sold and terminal-allocated states. Do not expose offline seats to online buyers.
- Passenger details for each traveler, age category, guardian links for infants and passport details/image for international trips.
- Payment instructions for manual transfers, reference submission, one-hour hold countdown and pending verification status.
- Booking confirmation with downloadable PDF ticket, QR presentation and email delivery status.
- Registration, login, account recovery and profile screens.

## Passenger dashboard

- Overview with upcoming trips and notifications.
- Booking history, trip details, tickets and payment status.
- Cancellation preview showing refund amount, penalty and affected journey leg.
- Replacement-trip offer with accept and decline actions.
- Refund progress and language preference.

## Staff workspace

Use a sidebar on desktop and a compact navigation menu on mobile. Show branch context and role-appropriate actions.

- Administrator overview with revenue, occupancy, bookings, expenses and branch comparison.
- Operations screens for routes, stations, schedules, dated trips, buses, drivers, maintenance and disruptions.
- Ticket agent terminal sale with seat map, passenger details, cash entry and shift totals.
- Finance queue with payment evidence, verification, refund processing and payout records.
- Inspector screen with QR scan or manual reference entry, boarding result and luggage weighing/tagging.
- Driver view with assigned trip and manual status updates.
- Branch manager screens for shifts, attendance, expense approvals and cash reconciliation.
- Reports with date filters and PDF/Excel export actions.

## Offline terminal view

Show connection state, last synchronization time, downloaded trip manifests and the terminal's allocated seats. Allow cash sales only from those seats. Show pending events, synchronization progress and exceptions. Clearly distinguish unsynced records from confirmed central records. Include a trip-change warning and staff review path.

## Interaction and state coverage

Provide loading, empty, success, validation and failure states for each major flow. Show payment pending, expired hold, unavailable seat, duplicate boarding, cancelled trip and refund status. Confirm consequential actions with a clear summary. Avoid relying on color alone for seat or payment status.

## Demo scenarios

Use fictional passengers and documents. Demonstrate Addis Ababa–Hawassa and an illustrative international route, a family booking, a round trip, a manual payment review, a disrupted departure and a terminal selling from its 10-seat allocation. Treat route names as examples until the company confirms launch routes.

## Decisions awaiting confirmation

Infant fare and seating, infant luggage, the payment review deadline, exact refund boundary, company-cancellation refund policy, fractional luggage rounding and passport image retention remain open. Show these as configurable or pending in the handoff.
