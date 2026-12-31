# Zemen Bus — design

## Architecture

Use Next.js with TypeScript and Tailwind CSS on Vercel. Use Supabase PostgreSQL for persistent business records, Supabase Auth for accounts and Supabase Storage for ticket PDFs and document images. Use a dedicated email delivery provider and a scheduled job for reminders. Keep the first implementation in one Next.js application.

## Areas

- Public website: green-and-white homepage, trip search, route information and account entry.
- Passenger area: booking flow, payment submission, tickets, cancellations, refunds and notifications.
- Staff area: role-specific navigation for operations, sales, finance, inspection, drivers and branch management.
- Terminal offline view: downloaded trip allocations, manifests and pending local events in IndexedDB.

Use the logo at outputs/zemen-bus-logo.svg as the starting brand asset. Make layouts usable on phones and terminal computers. Translate interface text into English, Amharic and Afaan Oromo.

## Data model

Use the tables and relationships in outputs/zemen-bus-database-blueprint.md as the logical starting point. Create versioned Supabase migrations, including constraints and indexes. Add a trip seat inventory snapshot when assigning a bus so later fleet changes do not alter historical tickets.

Keep recurring schedules separate from dated trips. Store monetary amounts in ETB using exact decimal or integer minor units. Store timestamps with time zone and display station-local times. Keep the fare and passenger category at purchase on each ticket item.

## Booking flow

1. Search dated trips and choose seats for each leg.
2. Atomically acquire available seats for the booking. Use database transactions and uniqueness constraints on active trip-seat allocations.
3. Create a one-hour payment hold and display the deadline.
4. Record cash or submitted transfer details. Finance verifies transfers manually.
5. Confirm the allocation and issue the ticket once payment is verified. Queue email delivery and make the PDF available in the dashboard.
6. Expire unpaid holds and release seats. Define a bounded review window for submitted payments before launch.

## Other workflows

- Cancellation calculates the applicable refund per ticket and leg. Finance records the manual payout. A boarded ticket cannot be refunded.
- Disruption processing offers replacement trips with available seats, records passenger acceptance and transfers seats atomically. Track any extra fare paid by the company.
- Boarding checks the ticket status and records a single boarding event.
- Luggage records weight, allowance, excess fee, tag and payment.
- Shift closure compares expected cash against counted cash. Branch managers review differences and approve expenses and attendance.

## Offline design

Allocate 10 specific seats per trip to designated terminals while connected. Record a central allocation so other channels cannot sell those seats. Download the allocation and relevant manifest to the terminal. Offline cash sales must use only that terminal's seats. Record local boarding events and unique event IDs. On reconnection, submit events idempotently and surface conflicts for staff review. Never release an allocation merely because a terminal is disconnected. Release only after sales are reconciled and the terminal has stopped selling that allocation.

If a trip is changed or cancelled during an outage, flag affected events for staff reconciliation on reconnection. Document a station procedure for communicating changes during outages.

## Verification

Test concurrent seat claims, expired holds, manual payment review, refund boundaries, trip transfers, duplicate QR scans, offline replay, multilingual screens and report totals. Exercise end-to-end booking from both the public website and terminal.

## Launch decisions

Confirm the three neighboring countries and launch routes, infant fare and permitted seating, infant luggage, payment-review deadline, exact refund boundary, full-refund rules, fractional luggage rounding and passport-image retention. Keep unresolved policies configurable or disabled until agreed.
