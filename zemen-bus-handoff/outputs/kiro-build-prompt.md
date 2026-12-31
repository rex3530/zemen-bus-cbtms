# Prompt for Kiro

Copy the following into Kiro with the same project folder open, after reviewing Gemini's prototype.

---

Build the production Zemen Bus Cross-Country Bus Transportation Management System (CBTMS) in this workspace.

Read `.kiro/specs/zemen-bus/requirements.md`, `design.md`, `tasks.md`, `outputs/zemen-bus-database-blueprint.md`, `outputs/ui-ux-brief.md` and the supplied logo at `outputs/zemen-bus-logo.svg`. If `design-prototype/` exists, read its README, DESIGN-SYSTEM and HANDOFF files and inspect its screens. Use the approved prototype as the visual reference and the requirements as the business source of truth.

The public homepage layout reference is `outputs/zemen-bus-layout-reference.png`. Preserve the approved green-and-white interpretation of its hero, overlapping route search, service cards, route photography, company section and footer.

Use Next.js, TypeScript, Tailwind CSS, Supabase PostgreSQL, Supabase Auth and Storage, with Vercel deployment. Keep production code in the Next.js application. Recreate approved visual components as reusable React components and connect them to real workflows. Do not copy demo data into production.

Implement the tasks in order. Start with the application foundation and database migrations, then accounts and branch roles, operations, booking, manual payments, PDF/QR tickets, boarding, refunds, transfers, luggage, staff management, reports, email notifications and limited offline terminal operations.

Preserve these core rules:
- One company, ETB only, English/Amharic/Afaan Oromo, 50-seat standard buses and fixed schedules.
- Online and terminal bookings share inventory. No intermediate boarding. Allow family and round-trip bookings. Hold unpaid seats for one hour.
- Verify transfers manually. Issue tickets after payment confirmation. Keep paid fares fixed on the ticket.
- Child ages 5–12 receive 20% off. Adult luggage allowance is 21 kg, child allowance is 15 kg, and excess costs 200 ETB/kg.
- Refunds depend on cancellation time. Boarded tickets cannot be refunded. Offer alternative trips first during disruptions and let passengers decide.
- Reserve 10 specific seats per trip for designated offline terminals. Reconcile offline sales before releasing unused seats.

Resolve visual details from the prototype. Where business rules are still proposed, keep them configurable or disabled and record the decision needed. Do not invent a bank API integration or enable unconfirmed infant seating policies.

Add automated checks for seat concurrency, hold expiry, payment confirmation, refund calculations, duplicate boarding, trip transfers, offline replay and report totals. Verify key journeys on mobile and desktop. Provide setup instructions, environment variable names without real credentials, Supabase migration instructions, test commands and Vercel deployment steps.

Work in reviewable stages. Update the task checklist as work is verified. Report completed features, failing checks and remaining launch decisions at each stage.

---
