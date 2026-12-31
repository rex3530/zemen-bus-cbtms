# Zemen Bus CBTMS requirements

## Scope

Build a responsive web application for one bus company operating in Ethiopia and neighboring countries. Use green and white branding, ETB only, and English, Amharic and Afaan Oromo. Deploy on Vercel with Supabase. Use the supplied logo in outputs/zemen-bus-logo.svg.

## Requirements

### R1 — Accounts and branches
- Passengers shall create an account to book online. One account may book for multiple passengers.
- Staff shall work under the relevant business roles: administrator, branch manager, operations manager, ticket agent, finance officer, ticket inspector and driver.
- Administrators shall oversee all branches. Branch managers shall view and manage their own branch.
- Branches shall represent company operations at public bus stations.

### R2 — Fleet and schedules
- Operations staff shall manage buses with 50 seats, routes, stations, recurring fixed schedules and dated trips.
- Each trip shall have one assigned driver and one bus.
- A bus in maintenance shall be unavailable for assignment. Prevent overlapping bus or driver assignments.
- Booking shall support origin-to-destination journeys only, with no intermediate boarding.

### R3 — Booking and fares
- Passengers and terminal agents shall use the same trip inventory.
- Support one-way and round-trip bookings, with independently cancellable legs and any available return date.
- Allow multiple tickets per booking, limited by available seats.
- Hold unpaid seats for one hour. A submitted payment awaiting review needs a separately agreed review deadline.
- Price by date and demand within configurable limits. Preserve the fare charged for each ticket.
- Ages 5–12 receive 20% off and a seat. Infants under five are linked to a guardian. Infant fare and shared seating require confirmation before launch.

### R4 — Payments and tickets
- Accept cash, Telebirr, CBE and other bank or mobile transfers through manual recording and verification. Do not depend on bank APIs.
- Finance staff shall verify submitted transfers. Cash agents shall record terminal payments.
- After confirmation, issue a downloadable PDF with a unique ticket reference and QR code, email it and retain it in the passenger dashboard.
- Collect each passenger's name, phone and ID or passport number. For international journeys collect passport expiry and image.

### R5 — Boarding and disruptions
- Inspectors shall scan ticket QR codes and record boarding once per ticket.
- Drivers shall manually update trip status. Do not include live GPS.
- When a trip is disrupted, offer available replacement seats first. Passengers may accept or decline. The company covers a higher replacement fare.
- If no replacement is accepted, process a full refund as the proposed company-cancellation policy.

### R6 — Cancellations and refunds
- Allow cancellation of an individual journey leg.
- Proposed policy is full refund more than 24 hours before departure, 90% within 24 hours before departure, and 50% after departure when not boarded.
- Do not refund boarded tickets. Finance staff shall record manual refunds against the original payment.
- Confirm the exact 24-hour boundary and proposed full-refund rules before enabling production refunds.

### R7 — Luggage
- Record luggage weight and a tag linked to the ticket.
- Adults receive 21 kg and children aged 5–12 receive 15 kg free. Excess costs 200 ETB per kg, paid at the station.
- Confirm infant allowance and fractional-weight rounding before launch.

### R8 — Company management
- Track expenses, including fuel, maintenance, driver payments and station fees.
- Branch managers shall approve expenses and attendance and create staff shifts.
- Reconcile each agent's expected and counted cash at shift close and flag differences.
- Provide daily, weekly, monthly and yearly reports for revenue, expenses, bookings, refunds, occupancy and branch performance, with PDF and Excel export.

### R9 — Communication
- Send email reminders 24 hours and one hour before departure.
- Email passengers about significant delays and cancellations.
- Offer English, Amharic and Afaan Oromo for the public website and dashboards.

### R10 — Limited offline operation
- Reserve 10 specific seats per trip for designated terminal offline sales before disconnection. Divide them without overlap if multiple terminals participate.
- Allow viewing downloaded schedules and manifests, recording boarding and recording cash sales against allocated seats.
- Keep offline seats unavailable to other sales channels until the terminal stops selling and reconciliation completes.
- On reconnection, synchronize each local event once and show reconciliation exceptions to staff.
- Require a connection for transfer verification and new seat allocations.

## Acceptance examples

- Two simultaneous online requests for the same seat cannot both succeed.
- An offline seat cannot be sold online while its allocation is active.
- A 2,000 ETB adult fare yields a 1,600 ETB child fare.
- A 26 kg adult bag generates a 1,000 ETB excess fee.
- A 2,000 ETB unboarded ticket cancelled after departure yields a 1,000 ETB refund.
- Repeating an offline synchronization does not duplicate a sale or boarding.
- A round-trip return cancellation leaves the outbound ticket active.
