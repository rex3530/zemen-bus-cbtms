/* Passenger Dashboard, Staff Workspace, and Offline Terminal Views */
window.ZemenViewsDashboards = {
  renderPassenger(state) {
    const C = window.ZemenComponents;
    const bookings = state.passengerBookings;
    const cancelPreview = state.cancelPreview;

    return `
      <section class="section">
        <div class="container">
          <div class="panel">
            <div class="panel__header">
              <div>
                <h2>Passenger Dashboard</h2>
                <p style="margin:4px 0 0;font-size:var(--zb-text-xs);color:var(--zb-text-muted);">
                  Signed in as <strong>Selamawit Bekele (Demo Account)</strong> • Preferred Language: <strong>${state.lang.toUpperCase()}</strong>
                </p>
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-nav="home">+ Book New Trip</button>
            </div>

            <div class="alert alert--info">
              <span><strong>Notifications (Demo):</strong> 24-hour &amp; 1-hour departure email reminders are scheduled for <strong>ZMN-8841</strong>.</span>
            </div>

            ${cancelPreview ? `
              <div class="panel" style="border:2px solid #f59e0b;background:var(--zb-warn-bg);margin-bottom:16px;">
                <h3 style="margin:0 0 8px;color:var(--zb-warn-text);">Cancellation Preview — ${cancelPreview.legLabel}</h3>
                <p style="margin:0 0 8px;font-size:var(--zb-text-sm);">
                  <strong>Proposed Policy (Pending Launch Confirmation):</strong> 100% refund &gt;24h before departure, 90% within 24h, 50% after departure (unboarded), 0% if boarded.
                </p>
                <p style="margin:0 0 12px;font-size:var(--zb-text-sm);">
                  Leg Amount: <strong>${C.formatEtb(cancelPreview.amountEtb)}</strong> • Refund Rate: <strong>${cancelPreview.rate}%</strong> • Estimated Refund: <strong>${C.formatEtb(cancelPreview.refundEtb)}</strong>
                </p>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  <button type="button" id="confirm-cancel-leg" class="btn btn-danger btn-sm">Confirm Leg Cancellation</button>
                  <button type="button" id="dismiss-cancel-leg" class="btn btn-ghost btn-sm" style="background:#fff;">Keep Ticket</button>
                </div>
              </div>
            ` : ""}

            ${bookings.map(bk => `
              <div class="panel" style="margin-bottom:16px;">
                <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">
                  <div>
                    <strong style="font-size:var(--zb-text-lg);color:var(--zb-green-forest);">${bk.routeLabel}</strong>
                    <div style="font-size:var(--zb-text-xs);color:var(--zb-text-muted);">Booking Ref: <strong>${bk.reference}</strong> • Payment: ${bk.paymentMethod} (${bk.paymentRef})</div>
                  </div>
                  <span class="badge ${bk.paymentStatus === "Confirmed" ? "badge--success" : "badge--warn"}">${bk.paymentStatus}</span>
                </div>

                ${bk.disruptionOffer && bk.disruptionOffer.active ? `
                  <div class="alert alert--warn">
                    <div>
                      <strong>⚠ Trip Disruption — Replacement Offer:</strong> ${bk.disruptionOffer.reason}<br>
                      Offered Trip: <strong>${bk.disruptionOffer.replacementTrip}</strong><br>
                      Fare Difference: ${C.formatEtb(bk.disruptionOffer.companyCoversDiff)} <strong>covered by Zemen Bus</strong>.
                      <div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;">
                        ${bk.disruptionOffer.decision === "Pending" ? `
                          <button type="button" class="btn btn-primary btn-sm" data-disruption-decision="${bk.id}|Accepted">Accept Replacement</button>
                          <button type="button" class="btn btn-danger btn-sm" data-disruption-decision="${bk.id}|Declined">Decline (Full Refund - Proposed)</button>
                        ` : `<span class="badge badge--info">Decision: ${bk.disruptionOffer.decision}</span>`}
                      </div>
                    </div>
                  </div>
                ` : ""}

                <div class="table-wrap">
                  <table class="data-table">
                    <thead><tr><th>Journey Leg</th><th>Status</th><th>Amount</th><th>Actions</th></tr></thead>
                    <tbody>
                      ${bk.legs.map(leg => `
                        <tr>
                          <td><strong>${leg.label}</strong></td>
                          <td><span class="badge ${leg.status === "Confirmed" ? "badge--success" : leg.status === "Cancelled" ? "badge--danger" : "badge--warn"}">${leg.status}</span></td>
                          <td>${C.formatEtb(leg.amountEtb)}</td>
                          <td>
                            ${leg.status === "Confirmed" ? `
                              <button type="button" class="btn btn-outline btn-sm" data-preview-cancel="${bk.id}|${leg.id}">Cancel Leg</button>
                            ` : leg.status === "Cancelled" ? `<span style="font-size:var(--zb-text-xs);color:var(--zb-text-muted);">Refund Queued</span>` : "—"}
                          </td>
                        </tr>
                      `).join("")}
                    </tbody>
                  </table>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </section>
    `;
  },

  renderStaff(state) {
    const C = window.ZemenComponents;
    const role = state.staffRole;
    const roles = [
      { id: "admin", label: "Admin Overview" },
      { id: "ops", label: "Operations & Fleet" },
      { id: "agent", label: "Ticket Agent (POS)" },
      { id: "finance", label: "Finance Queue" },
      { id: "inspector", label: "Inspector & Luggage" },
      { id: "driver", label: "Driver Trip Status" },
      { id: "manager", label: "Branch Manager" },
      { id: "reports", label: "Reports & Export" }
    ];

    let mainHtml = "";

    if (role === "admin") {
      mainHtml = `
        <div class="kpi-grid">
          <div class="kpi-card"><div class="kpi-card__label">Daily Revenue (Demo)</div><div class="kpi-card__value">184,500 ETB</div></div>
          <div class="kpi-card"><div class="kpi-card__label">Fleet Occupancy</div><div class="kpi-card__value">78%</div></div>
          <div class="kpi-card"><div class="kpi-card__label">Pending Transfers</div><div class="kpi-card__value">${state.financeQueue.filter(f => f.status === "Pending").length}</div></div>
          <div class="kpi-card"><div class="kpi-card__label">Active Branches</div><div class="kpi-card__value">4</div></div>
        </div>
        <div class="panel">
          <div class="panel__header"><h3>Branch Performance Comparison (Demo Data)</h3></div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Branch</th><th>Revenue</th><th>Expenses</th><th>Occupancy</th><th>Cash Variance</th></tr></thead>
              <tbody>
                <tr><td><strong>Addis Ababa Central</strong></td><td>112,000 ETB</td><td>30,900 ETB</td><td>84%</td><td><span class="badge badge--warn">-200 ETB</span></td></tr>
                <tr><td><strong>Hawassa Lakeside</strong></td><td>48,500 ETB</td><td>8,200 ETB</td><td>76%</td><td><span class="badge badge--success">0 ETB</span></td></tr>
                <tr><td><strong>Bahir Dar Tana</strong></td><td>24,000 ETB</td><td>6,400 ETB</td><td>69%</td><td><span class="badge badge--success">0 ETB</span></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (role === "ops") {
      mainHtml = `
        <div class="panel">
          <div class="panel__header"><h3>Fleet &amp; Dated Trips</h3></div>
          <div class="alert alert--info"><span>Buses in <strong>maintenance</strong> (e.g. ET-3-C77412) are blocked from trip assignment.</span></div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Trip ID</th><th>Route</th><th>Date / Time</th><th>Bus</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${window.ZemenData.trips.map(tr => `
                  <tr>
                    <td><code>${tr.id}</code></td>
                    <td>${C.stationShort(tr.originId)} → ${C.stationShort(tr.destinationId)}</td>
                    <td>${tr.date} ${tr.departTime}</td>
                    <td>${tr.busId.toUpperCase()}</td>
                    <td><span class="badge ${tr.status === "Disrupted" ? "badge--warn" : "badge--success"}">${tr.status}</span></td>
                    <td><button type="button" class="btn btn-outline btn-sm" data-toggle-disrupt="${tr.id}">${tr.status === "Disrupted" ? "Restore" : "Mark Disrupted"}</button></td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (role === "agent") {
      const trip = window.ZemenData.trips[0];
      mainHtml = `
        <div class="panel">
          <div class="panel__header">
            <h3>Ticket Agent Terminal Sale — Addis Ababa</h3>
            <span class="badge badge--offline">Shift Cash Total: ${C.formatEtb(state.agentShiftCash)}</span>
          </div>
          <div class="coach-layout">
            ${C.renderSeatMap(trip, state.agentSelectedSeats, "terminal")}
            <form id="agent-sale-form" class="panel" style="background:var(--zb-green-tint);">
              <h4 style="margin:0 0 10px;">Counter Cash Sale</h4>
              <p style="font-size:var(--zb-text-xs);color:var(--zb-text-muted);margin:0 0 10px;">Select from Terminal-Allocated Seats (41–50) on the left.</p>
              <div class="field" style="margin-bottom:10px;"><label>Passenger Name *</label><input name="name" required placeholder="Abebe Tadesse"></div>
              <div class="field" style="margin-bottom:10px;"><label>Phone *</label><input name="phone" required placeholder="+251 911 223 344"></div>
              <div class="field" style="margin-bottom:12px;">
                <label>Category</label>
                <select name="cat"><option value="adult">Adult (2,000 ETB)</option><option value="child">Child 5–12 (1,600 ETB)</option></select>
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%;" ${state.agentSelectedSeats.length === 0 ? "disabled" : ""}>
                Record Cash Sale (${state.agentSelectedSeats.length} seat)
              </button>
            </form>
          </div>
        </div>
      `;
    } else if (role === "finance") {
      mainHtml = `
        <div class="panel">
          <div class="panel__header"><h3>Manual Transfer Verification Queue</h3></div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Ref</th><th>Passenger</th><th>Method</th><th>Transfer ID</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${state.financeQueue.map(item => `
                  <tr>
                    <td><strong>${item.bookingRef}</strong></td>
                    <td>${item.passenger}</td>
                    <td>${item.method}</td>
                    <td><code>${item.reference}</code></td>
                    <td>${C.formatEtb(item.amountEtb)}</td>
                    <td><span class="badge ${item.status === "Verified" ? "badge--success" : item.status === "Rejected" ? "badge--danger" : "badge--warn"}">${item.status}</span></td>
                    <td>
                      ${item.status === "Pending" ? `
                        <button type="button" class="btn btn-primary btn-sm" data-fin-action="${item.id}|Verified">Verify</button>
                        <button type="button" class="btn btn-danger btn-sm" data-fin-action="${item.id}|Rejected">Reject</button>
                      ` : "Done"}
                    </td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else if (role === "inspector") {
      mainHtml = `
        <div class="form-grid">
          <div class="panel">
            <div class="panel__header"><h3>QR Boarding Check</h3></div>
            <form id="inspector-board-form" style="display:flex;flex-direction:column;gap:12px;">
              <div class="field">
                <label for="insp-ref">Ticket Reference (try ZMN-TKT-8841A)</label>
                <input id="insp-ref" name="ticketRef" value="ZMN-TKT-8841A" required>
              </div>
              <button type="submit" class="btn btn-primary">Scan &amp; Record Boarding</button>
            </form>
            ${state.inspectorMsg ? `<div class="alert ${state.inspectorMsg.type === "error" ? "alert--danger" : "alert--success"}" style="margin-top:12px;"><span>${state.inspectorMsg.text}</span></div>` : ""}
          </div>

          <div class="panel">
            <div class="panel__header"><h3>Luggage Weighing &amp; Tagging</h3></div>
            <form id="luggage-form" style="display:flex;flex-direction:column;gap:12px;">
              <div class="field">
                <label for="lug-cat">Passenger Category</label>
                <select id="lug-cat" name="cat">
                  <option value="21">Adult (21 kg free)</option>
                  <option value="15">Child 5–12 (15 kg free)</option>
                </select>
              </div>
              <div class="field">
                <label for="lug-wt">Measured Weight (kg)</label>
                <input id="lug-wt" name="weight" type="number" min="0" step="1" value="26" required>
              </div>
              <button type="submit" class="btn btn-outline">Calculate Excess &amp; Issue Tag</button>
            </form>
            ${state.luggageResult ? `<div class="alert alert--info" style="margin-top:12px;"><span>${state.luggageResult}</span></div>` : ""}
          </div>
        </div>
      `;
    } else if (role === "driver") {
      mainHtml = `
        <div class="panel">
          <div class="panel__header"><h3>Driver Assigned Trip — Abebe Bikila (Demo)</h3><span class="badge badge--info">Manual Status (No GPS)</span></div>
          <p><strong>Route:</strong> Addis Ababa → Hawassa • <strong>Bus:</strong> ET-3-A48210 • <strong>Departure:</strong> 06:30</p>
          <p>Current Status: <span class="badge badge--success">${state.driverStatus}</span></p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            ${["Scheduled", "Boarding", "Departed", "Arrived"].map(st => `
              <button type="button" class="btn ${state.driverStatus === st ? "btn-primary" : "btn-outline"} btn-sm" data-driver-status="${st}">${st}</button>
            `).join("")}
          </div>
        </div>
      `;
    } else if (role === "manager") {
      mainHtml = `
        <div class="panel">
          <div class="panel__header"><h3>Branch Cash Reconciliation &amp; Expense Approvals</h3></div>
          <div class="table-wrap" style="margin-bottom:16px;">
            <table class="data-table">
              <thead><tr><th>Shift</th><th>Staff</th><th>Expected</th><th>Counted</th><th>Status</th></tr></thead>
              <tbody>
                ${window.ZemenData.shifts.map(s => `
                  <tr><td>${s.id}</td><td>${s.staff}</td><td>${C.formatEtb(s.expectedCash)}</td><td>${C.formatEtb(s.countedCash)}</td><td><span class="badge ${s.status === "Reconciled" ? "badge--success" : "badge--warn"}">${s.status}</span></td></tr>
                `).join("")}
              </tbody>
            </table>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Expense</th><th>Category</th><th>Amount</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                ${state.expenses.map(e => `
                  <tr>
                    <td>${e.id}</td><td>${e.category}</td><td>${C.formatEtb(e.amountEtb)}</td>
                    <td><span class="badge ${e.status === "Approved" ? "badge--success" : "badge--warn"}">${e.status}</span></td>
                    <td>${e.status === "Pending" ? `<button type="button" class="btn btn-primary btn-sm" data-approve-exp="${e.id}">Approve</button>` : "Approved"}</td>
                  </tr>
                `).join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
    } else {
      mainHtml = `
        <div class="panel">
          <div class="panel__header">
            <h3>Financial &amp; Occupancy Reports</h3>
            <div style="display:flex;gap:8px;">
              <button type="button" class="btn btn-outline btn-sm" onclick="window.print()">Export PDF</button>
              <button type="button" id="export-csv-btn" class="btn btn-primary btn-sm">Export Excel (CSV)</button>
            </div>
          </div>
          <p style="font-size:var(--zb-text-sm);color:var(--zb-text-muted);">Period: Daily / Weekly / Monthly / Yearly • All values in ETB (Demo Data).</p>
          <div class="table-wrap">
            <table class="data-table">
              <thead><tr><th>Metric</th><th>Addis Ababa</th><th>Hawassa</th><th>Bahir Dar</th><th>Total</th></tr></thead>
              <tbody>
                <tr><td>Ticket Revenue</td><td>112,000 ETB</td><td>48,500 ETB</td><td>24,000 ETB</td><td><strong>184,500 ETB</strong></td></tr>
                <tr><td>Refunds Issued</td><td>3,600 ETB</td><td>0 ETB</td><td>1,550 ETB</td><td><strong>5,150 ETB</strong></td></tr>
                <tr><td>Operating Expenses</td><td>30,900 ETB</td><td>8,200 ETB</td><td>6,400 ETB</td><td><strong>45,500 ETB</strong></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    return `
      <div class="container workspace">
        <aside class="workspace-sidebar" aria-label="Staff Role Navigation">
          <div style="padding-bottom:10px;border-bottom:1px solid var(--zb-border);">
            <strong style="color:var(--zb-green-forest);">Staff Workspace</strong>
            <div style="font-size:var(--zb-text-xs);color:var(--zb-text-muted);">Branch: Addis Ababa Central</div>
          </div>
          <ul class="sidebar-nav">
            ${roles.map(r => `
              <li><button type="button" class="${role === r.id ? "is-active" : ""}" data-staff-role="${r.id}">${r.label}</button></li>
            `).join("")}
          </ul>
        </aside>
        <div>${mainHtml}</div>
      </div>
    `;
  },

  renderOffline(state) {
    const C = window.ZemenComponents;
    const trip = window.ZemenData.trips[0];
    return `
      <section class="section">
        <div class="container">
          <div class="panel">
            <div class="panel__header">
              <div>
                <h2>Offline Terminal Workspace — Lam Beret Counter</h2>
                <p style="margin:4px 0 0;font-size:var(--zb-text-xs);color:var(--zb-text-muted);">Last Sync: ${state.offline.lastSync} • Allocated Seats: 41–50</p>
              </div>
              <div style="display:flex;gap:8px;align-items:center;">
                <span class="badge ${state.offline.isOffline ? "badge--offline" : "badge--success"}">
                  ${state.offline.isOffline ? "● OFFLINE MODE (IndexedDB Local)" : "● CONNECTED"}
                </span>
                <button type="button" id="toggle-offline-btn" class="btn btn-outline btn-sm">
                  ${state.offline.isOffline ? "Reconnect Network" : "Simulate Outage"}
                </button>
              </div>
            </div>

            ${state.offline.tripConflict ? `
              <div class="alert alert--warn">
                <span><strong>⚠ Trip Change During Outage:</strong> Central operations updated bus assignment on <code>trp-1001</code> while offline. Local events require staff review upon sync.</span>
                <button type="button" id="resolve-conflict-btn" class="btn btn-primary btn-sm">Mark Reviewed</button>
              </div>
            ` : ""}

            <div class="coach-layout">
              ${C.renderSeatMap(trip, state.offline.selectedSeats, "terminal")}
              <div>
                <div class="panel" style="background:var(--zb-green-tint);margin-bottom:14px;">
                  <h3 style="margin:0 0 8px;">Offline Cash Sale (Seats 41–50 Only)</h3>
                  <form id="offline-sale-form" style="display:flex;flex-direction:column;gap:10px;">
                    <div class="field"><label>Passenger Name *</label><input name="name" required placeholder="Kassa Tesfaye"></div>
                    <button type="submit" class="btn btn-primary btn-sm" ${state.offline.selectedSeats.length === 0 ? "disabled" : ""}>
                      Queue Local Cash Sale (${state.offline.selectedSeats.length} seat)
                    </button>
                  </form>
                </div>

                <div class="panel">
                  <div class="panel__header">
                    <h3>Pending Local Events (${state.offline.events.length})</h3>
                    <button type="button" id="sync-offline-btn" class="btn btn-dark btn-sm" ${state.offline.isOffline || state.offline.events.length === 0 ? "disabled" : ""}>
                      Sync Idempotently
                    </button>
                  </div>
                  ${state.offline.events.length === 0 ? `<p style="font-size:var(--zb-text-xs);color:var(--zb-text-muted);margin:0;">All local events synchronized with central inventory.</p>` : `
                    <ul style="list-style:none;padding:0;margin:0;font-size:var(--zb-text-xs);display:flex;flex-direction:column;gap:6px;">
                      ${state.offline.events.map(ev => `
                        <li style="padding:6px 8px;background:var(--zb-offline-bg);border-radius:6px;">
                          <strong>${ev.type}</strong> • Seat ${ev.seat} • <code>${ev.id}</code>
                        </li>
                      `).join("")}
                    </ul>
                  `}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  }
};
