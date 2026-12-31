/* Reusable UI Components for Zemen Bus CBTMS */
window.ZemenComponents = {
  formatEtb(amount) {
    return `${Number(amount).toLocaleString("en-US")} ETB`;
  },

  stationName(id) {
    const st = window.ZemenData.stations.find(s => s.id === id);
    return st ? st.name : id;
  },

  stationShort(id) {
    const st = window.ZemenData.stations.find(s => s.id === id);
    return st ? st.city : id;
  },

  icon(name) {
    const icons = {
      ticket: `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V9Z"/><path d="M13 7v10"/></svg>`,
      clock: `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
      mapPin: `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M12 21s-6-5.686-6-11a6 6 0 1 1 12 0c0 5.314-6 11-6 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>`,
      luggage: `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="6" y="7" width="12" height="14" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2"/><path d="M10 12v5M14 12v5"/></svg>`,
      support: `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 16 0v5a2 2 0 0 1-2 2h-2v-6h4"/><path d="M4 13h4v6H6a2 2 0 0 1-2-2v-4Z"/></svg>`,
      qr: `<svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM14 20h2"/></svg>`
    };
    return icons[name] || "";
  },

  /* Deterministic visual QR SVG for ticket preview */
  renderQrSvg(seedText) {
    const size = 132;
    const cells = 11;
    const cellSize = size / cells;
    let hash = 0;
    for (let i = 0; i < seedText.length; i++) {
      hash = (hash * 31 + seedText.charCodeAt(i)) >>> 0;
    }
    let rects = "";
    for (let r = 0; r < cells; r++) {
      for (let c = 0; c < cells; c++) {
        const isCorner = (r < 3 && c < 3) || (r < 3 && c >= cells - 3) || (r >= cells - 3 && c < 3);
        const bit = ((hash >> ((r * cells + c) % 24)) & 1) === 1;
        if (isCorner || bit) {
          rects += `<rect x="${(c * cellSize).toFixed(1)}" y="${(r * cellSize).toFixed(1)}" width="${cellSize.toFixed(1)}" height="${cellSize.toFixed(1)}" fill="#075534"/>`;
        }
      }
    }
    return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="Ticket QR Code for ${seedText}" style="background:#fff;padding:6px;border:1px solid #d2e0d8;border-radius:8px;">${rects}</svg>`;
  },

  /* 50-Seat Coach Map: 11 rows of 2+2 (44 seats) + 1 back row of 5? Wait: 11*4 + 6? Let's do 11 rows of 4 (1-44) + back row of 5 (45-49)? Or 11*4=44 + 5 = 49 + 1? Better: 12 rows of 4 (1-48) + 2 or 11 rows of 4 + 1 row of 5? Actually 45 + 5 = 50! 10 rows of 4 (40) + 1 row of 5? No, 10*4=40, 11*4=44, 12*4=48. Standard 50-seat coach: 11 rows of 4 (44) + 1 row of 5 (49) + 1? Or 12 rows of 4 (48) + 2? Let's use 11 rows of 2+2 (44) + 1 row of 5? Let's do 11 rows of 4 (seats 1-44) + 1 row of 5? Wait: 12 rows of 4 is 48, plus 2. Or 10 rows of 4 (1-40) + 2 rows of 5 (41-50) or 11 rows of 4 + 1 back row of 6? Let's render 11 rows of 2+2 (seats 1-44) and a 6-seat or 5-seat? Wait: 1-45 (11 rows of 4 = 44 + 1? No, 1-45 + 5 = 50!). Even cleaner: 12 rows of 4 (1-48) and 2 seats (49-50), OR 10 rows of 4 (1-40) + 2 rows of 5 (41-50). Let's do 11 rows of 4 (1-44) + 1 back row of 5? Let's just do 12 rows of 4 (1-48) + 2 at back (49-50) so every seat 1..50 is clearly numbered! */
  renderSeatMap(trip, selectedSeats, mode = "online") {
    const t = window.ZemenI18n.t.bind(window.ZemenI18n);
    const getSeatState = (num) => {
      if (selectedSeats.includes(num)) return "selected";
      if (trip.soldSeats.includes(num)) return "sold";
      if (trip.heldSeats.includes(num)) return "held";
      if (trip.terminalBlockSeats.includes(num)) {
        return mode === "terminal" ? "terminal-active" : "terminal";
      }
      return "available";
    };

    const symbolFor = (state) => {
      if (state === "selected") return "✓";
      if (state === "held") return "⏳";
      if (state === "sold") return "✕";
      if (state === "terminal" || state === "terminal-active") return "T";
      return "○";
    };

    let rowsHtml = "";
    for (let r = 0; r < 12; r++) {
      const base = r * 4 + 1;
      const seats = [base, base + 1, base + 2, base + 3];
      rowsHtml += `<div class="seat-row">`;
      seats.forEach((num, idx) => {
        if (idx === 2) rowsHtml += `<div class="seat-aisle" aria-hidden="true">${r + 1}</div>`;
        const st = getSeatState(num);
        const disabled = (mode === "online" && (st === "sold" || st === "held" || st === "terminal")) ||
                         (mode === "terminal" && st !== "terminal-active" && st !== "selected");
        const label = `Seat ${num}: ${st}`;
        rowsHtml += `
          <button type="button"
            class="seat-btn seat-btn--${st}"
            data-seat="${num}"
            aria-label="${label}"
            aria-pressed="${st === "selected"}"
            ${disabled ? "disabled" : ""}>
            <span>${num}</span>
            <span aria-hidden="true">${symbolFor(st)}</span>
          </button>`;
      });
      rowsHtml += `</div>`;
    }
    // Seats 49 and 50 in back row
    rowsHtml += `<div class="seat-row">`;
    [49, 50].forEach((num, idx) => {
      if (idx === 1) rowsHtml += `<div class="seat-aisle" aria-hidden="true">13</div><div></div><div></div>`;
      const st = getSeatState(num);
      const disabled = (mode === "online" && (st === "sold" || st === "held" || st === "terminal")) ||
                       (mode === "terminal" && st !== "terminal-active" && st !== "selected");
      rowsHtml += `
        <button type="button"
          class="seat-btn seat-btn--${st}"
          data-seat="${num}"
          aria-label="Seat ${num}: ${st}"
          aria-pressed="${st === "selected"}"
          ${disabled ? "disabled" : ""}>
          <span>${num}</span>
          <span aria-hidden="true">${symbolFor(st)}</span>
        </button>`;
    });
    rowsHtml += `</div>`;

    return `
      <div class="coach-chassis">
        <div class="coach-front">
          <span>🚌 Driver / Front Door</span>
          <span>50-Seat Coach (${trip.busId.toUpperCase()})</span>
        </div>
        <div class="seat-legend" role="note" aria-label="Seat status legend">
          <span class="seat-legend__item"><span class="badge badge--success">○ ${t("seat.available")}</span></span>
          <span class="seat-legend__item"><span class="badge badge--info">✓ ${t("seat.selected")}</span></span>
          <span class="seat-legend__item"><span class="badge badge--warn">⏳ ${t("seat.held")}</span></span>
          <span class="seat-legend__item"><span class="badge badge--neutral">✕ ${t("seat.sold")}</span></span>
          <span class="seat-legend__item"><span class="badge badge--offline">T ${t("seat.terminal")} (41–50)</span></span>
        </div>
        <div class="seat-grid">${rowsHtml}</div>
      </div>
    `;
  }
};
