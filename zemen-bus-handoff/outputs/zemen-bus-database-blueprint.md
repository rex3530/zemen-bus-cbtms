# Zemen Bus — CBTMS database blueprint

## Scope

One bus company, domestic and international routes, ETB pricing, public stations, and company branches. This is a proposed logical schema for Supabase PostgreSQL. It is a design document, not an applied database migration.

## Core tables

| Table | Main fields | Purpose |
|---|---|---|
| branches | id, name, city, country, time_zone | Company operating branch |
| stations | id, branch_id, name, city, country | Public boarding and arrival stations |
| profiles | id, full_name, phone, email, preferred_language | Account profile linked to Supabase Auth |
| staff | id, profile_id, branch_id, employee_number, active | Employee record |
| staff_roles | staff_id, role | Staff responsibilities |
| passengers | id, account_id, full_name, phone, document_type, document_number, passport_expiry | Passenger details, including family members |
| passenger_documents | id, passenger_id, file_path, uploaded_at, retention_until | International passport image reference |
| buses | id, registration_number, capacity, status | Fleet record, normally 50 seats |
| bus_seats | id, bus_id, seat_number | Physical seat layout |
| maintenance | id, bus_id, start_at, end_at, status, cost | Maintenance history and availability |
| drivers | id, staff_id, license_number, license_expiry | Driver record |
| routes | id, origin_station_id, destination_station_id, international, base_fare_etb | Route definition |
| schedules | id, route_id, departure_local_time, recurrence, active | Recurring timetable |
| trips | id, schedule_id, route_id, bus_id, driver_id, departure_at, arrival_at, status | Dated departure |
| fare_rules | id, route_id, valid_from, valid_to, occupancy_min, multiplier | Proposed dynamic pricing rules |
| bookings | id, account_id, reference, channel, created_at, status, total_etb | Booking order |
| booking_legs | id, booking_id, trip_id, status | One-way or return journey |
| ticket_items | id, booking_leg_id, passenger_id, passenger_category, fare_etb, status, guardian_ticket_id | Individual passenger ticket and fare snapshot |
| seat_allocations | id, trip_id, bus_seat_id, ticket_item_id, state, expires_at | Holds and confirmed seats |
| payments | id, booking_id, method, amount_etb, reference, receipt_path, status, verified_by, verified_at | Cash and manually verified transfers |
| refunds | id, payment_id, ticket_item_id, amount_etb, reason, status, processed_by, processed_at | Refund record |
| tickets | id, ticket_item_id, ticket_reference, issued_at, pdf_path | Downloadable ticket and QR reference |
| boardings | id, ticket_id, inspector_id, boarded_at, sync_status | Boarding events |
| luggage | id, ticket_item_id, weight_kg, allowance_kg, fee_etb, tag_number, payment_id | Weighing and excess luggage |
| transfers | id, ticket_item_id, old_trip_id, new_trip_id, decision, fare_difference_etb | Disruption offers and decisions |
| expenses | id, branch_id, category, amount_etb, incurred_at, approval_status, approved_by | Operating expenses |
| shifts | id, staff_id, branch_id, starts_at, ends_at | Staff work schedules |
| attendance | id, shift_id, clock_in, clock_out, approved_by | Attendance approval |
| cash_reconciliations | id, shift_id, expected_etb, counted_etb, difference_etb, status, reviewed_by | End-of-shift cash reconciliation |
| notifications | id, profile_id, trip_id, type, scheduled_at, sent_at, status | Email delivery and reminders |
| offline_blocks | id, trip_id, branch_id, terminal_id, state, allocated_at, released_at | Offline allocation of up to 10 seats |
| offline_block_seats | block_id, trip_id, bus_seat_id | Seats reserved for the assigned terminal |
| offline_events | id, block_id, terminal_id, local_event_id, event_type, payload, synced_at | Reconciliation of offline sales and boarding |

## Relationships

- A branch has stations, staff, expenses and shifts.
- A route connects two stations and has recurring schedules. Each dated trip has one bus and one driver.
- A booking has one or more legs. Each leg has individual passenger tickets.
- A ticket item can have a seat allocation and a generated ticket. An infant can be linked to a guardian ticket when permitted.
- Payments belong to bookings. Refunds reference the original payment and affected ticket items.
- A trip can have an offline block containing specific seats assigned to a terminal.

## Booking and finance rules

1. Hold a selected seat for one hour while payment is pending. A timely payment submission may extend the hold for manual verification under a policy still to be agreed.
2. Allocate seats atomically so concurrent requests cannot claim the same trip seat. An active offline allocation also counts as unavailable online.
3. Confirm tickets only after payment verification. Store the fare charged on each ticket item so later price changes do not alter it.
4. Adults pay the full dynamic fare. Ages 5–12 receive 20% off. Infant fare and lap seating require confirmation against applicable transport requirements before launch.
5. Proposed refund schedule is 100% more than 24 hours before departure, 90% within 24 hours before departure, and 50% after departure if not boarded. Boarded passengers receive no refund. Confirm the exact 24-hour boundary and the full-refund rule before implementation.
6. When a trip is disrupted, offer available replacement seats first. Passengers may decline. The company covers a higher replacement fare. A full refund is proposed when no replacement is accepted.
7. Adult luggage allowance is 21 kg and ages 5–12 receive 15 kg. Extra weight costs 200 ETB/kg, collected at the station.

## Limited offline workflow

Before an outage, allocate 10 specific seats per trip to a designated terminal. Reserve those seats centrally and download the allocation to that terminal. The remaining seats remain available centrally. If multiple terminals participate, divide the 10 seats between them without overlap.

The terminal can record cash sales against its assigned seats and record boarding from a downloaded manifest. Give each local event a unique identifier. On reconnection, upload events once, reconcile them, and review any exceptions. Release unused seats only after confirming the terminal has stopped selling them and all sales have been reconciled. Bank transfers and new allocations require a connection. A bus change or cancellation during an outage needs an explicit staff reconciliation procedure.

## Decisions still needed

- How long to hold a seat after a payment reference is submitted for manual review.
- Whether infants pay a fare, how their luggage is handled, and applicable seating and capacity limits.
- How to calculate fractional excess kilograms and any fare difference when a replacement is cheaper.
- How long to retain passport images and offline passenger records.
- Which three neighboring countries and initial routes will launch first.
