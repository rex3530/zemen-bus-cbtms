/* Zemen Bus CBTMS — Realistic Fictional Sample Data */
window.ZemenData = {
  branches: [
    { id: "br-add", name: "Addis Ababa Central Branch", city: "Addis Ababa", country: "Ethiopia", tz: "EAT (UTC+3)" },
    { id: "br-haw", name: "Hawassa Lakeside Branch", city: "Hawassa", country: "Ethiopia", tz: "EAT (UTC+3)" },
    { id: "br-bdr", name: "Bahir Dar Tana Branch", city: "Bahir Dar", country: "Ethiopia", tz: "EAT (UTC+3)" },
    { id: "br-nbo", name: "Nairobi Cross-Border Desk (Illustrative)", city: "Nairobi", country: "Kenya", tz: "EAT (UTC+3)" }
  ],

  stations: [
    { id: "st-add", branchId: "br-add", name: "Addis Ababa — Lam Beret Terminal", city: "Addis Ababa", country: "Ethiopia" },
    { id: "st-haw", branchId: "br-haw", name: "Hawassa — Main Bus Station", city: "Hawassa", country: "Ethiopia" },
    { id: "st-bdr", branchId: "br-bdr", name: "Bahir Dar — Central Terminal", city: "Bahir Dar", country: "Ethiopia" },
    { id: "st-ddw", branchId: "br-add", name: "Dire Dawa — Sabiyan Terminal", city: "Dire Dawa", country: "Ethiopia" },
    { id: "st-nbo", branchId: "br-nbo", name: "Nairobi — Eastleigh Coach Park (Demo)", city: "Nairobi", country: "Kenya" }
  ],

  routes: [
    {
      id: "rt-add-haw",
      originId: "st-add",
      destinationId: "st-haw",
      name: "Addis Ababa → Hawassa",
      reverseName: "Hawassa → Addis Ababa",
      distanceKm: 275,
      duration: "4h 30m",
      baseFareEtb: 2000,
      international: false,
      image: "assets/route-hawassa.jpg",
      summary: "Daily morning and afternoon express coaches along the Rift Valley highway."
    },
    {
      id: "rt-add-bdr",
      originId: "st-add",
      destinationId: "st-bdr",
      name: "Addis Ababa → Bahir Dar",
      reverseName: "Bahir Dar → Addis Ababa",
      distanceKm: 565,
      duration: "9h 15m",
      baseFareEtb: 3100,
      international: false,
      image: "assets/hero-coach.jpg",
      summary: "Scenic highland coach service with scheduled rest stops and assigned seating."
    },
    {
      id: "rt-add-nbo",
      originId: "st-add",
      destinationId: "st-nbo",
      name: "Addis Ababa → Nairobi (Illustrative)",
      reverseName: "Nairobi → Addis Ababa (Illustrative)",
      distanceKm: 1540,
      duration: "24h 00m",
      baseFareEtb: 9500,
      international: true,
      image: "assets/about-passengers.jpg",
      summary: "Cross-border coach corridor via Moyale. Valid passport required."
    }
  ],

  buses: [
    { id: "bus-101", reg: "ET-3-A48210", capacity: 50, status: "active", model: "Yutong ZK6122H9" },
    { id: "bus-102", reg: "ET-3-B19304", capacity: 50, status: "active", model: "King Long XMQ6127" },
    { id: "bus-103", reg: "ET-3-C77412", capacity: 50, status: "maintenance", model: "Yutong ZK6122H9" }
  ],

  drivers: [
    { id: "drv-1", name: "Abebe Bikila (Demo)", license: "ET-DL-88291", expiry: "2028-04-15", branchId: "br-add" },
    { id: "drv-2", name: "Tadesse Girma (Demo)", license: "ET-DL-54102", expiry: "2027-11-20", branchId: "br-haw" }
  ],

  trips: [
    {
      id: "trp-1001",
      routeId: "rt-add-haw",
      originId: "st-add",
      destinationId: "st-haw",
      busId: "bus-101",
      driverId: "drv-1",
      date: "2027-01-05",
      departTime: "06:30",
      arriveTime: "11:00",
      fareEtb: 2000,
      status: "Scheduled",
      international: false,
      terminalBlockSeats: [41, 42, 43, 44, 45, 46, 47, 48, 49, 50],
      soldSeats: [1, 2, 5, 6, 9, 14, 15, 22, 23],
      heldSeats: [7, 8]
    },
    {
      id: "trp-1002",
      routeId: "rt-add-haw",
      originId: "st-add",
      destinationId: "st-haw",
      busId: "bus-102",
      driverId: "drv-2",
      date: "2027-01-05",
      departTime: "13:30",
      arriveTime: "18:00",
      fareEtb: 2150,
      status: "Scheduled",
      international: false,
      terminalBlockSeats: [41, 42, 43, 44, 45, 46, 47, 48, 49, 50],
      soldSeats: [3, 4, 11, 12],
      heldSeats: [19]
    },
    {
      id: "trp-1003-ret",
      routeId: "rt-add-haw",
      originId: "st-haw",
      destinationId: "st-add",
      busId: "bus-101",
      driverId: "drv-1",
      date: "2027-01-08",
      departTime: "07:00",
      arriveTime: "11:30",
      fareEtb: 2000,
      status: "Scheduled",
      international: false,
      terminalBlockSeats: [41, 42, 43, 44, 45, 46, 47, 48, 49, 50],
      soldSeats: [1, 2, 10],
      heldSeats: []
    },
    {
      id: "trp-2001",
      routeId: "rt-add-bdr",
      originId: "st-add",
      destinationId: "st-bdr",
      busId: "bus-102",
      driverId: "drv-2",
      date: "2027-01-05",
      departTime: "05:45",
      arriveTime: "15:00",
      fareEtb: 3100,
      status: "Disrupted",
      disruptionNote: "Coach mechanical check — replacement 13:30 trip offered at no extra cost to passenger.",
      international: false,
      terminalBlockSeats: [41, 42, 43, 44, 45, 46, 47, 48, 49, 50],
      soldSeats: [1, 2, 3, 4, 5, 6],
      heldSeats: []
    },
    {
      id: "trp-3001",
      routeId: "rt-add-nbo",
      originId: "st-add",
      destinationId: "st-nbo",
      busId: "bus-101",
      driverId: "drv-1",
      date: "2027-01-05",
      departTime: "06:00",
      arriveTime: "06:00 (+1d)",
      fareEtb: 9500,
      status: "Scheduled",
      international: true,
      terminalBlockSeats: [41, 42, 43, 44, 45, 46, 47, 48, 49, 50],
      soldSeats: [1, 4, 13, 14, 17],
      heldSeats: [20]
    }
  ],

  sampleBookings: [
    {
      id: "BK-2027-8841",
      reference: "ZMN-8841",
      routeLabel: "Addis Ababa → Hawassa (Round-Trip)",
      departDate: "2027-01-05 06:30",
      returnDate: "2027-01-08 07:00",
      passengers: [
        { name: "Selamawit Bekele (Demo)", category: "Adult", seatOut: 14, seatRet: 10, fareOut: 2000, fareRet: 2000, boarded: false },
        { name: "Dawit Bekele (Demo)", category: "Child (5–12, 20% off)", seatOut: 15, seatRet: 11, fareOut: 1600, fareRet: 1600, boarded: false }
      ],
      totalEtb: 7200,
      paymentMethod: "Telebirr",
      paymentRef: "TB-9940218",
      paymentStatus: "Confirmed",
      ticketRef: "ZMN-TKT-8841A",
      legs: [
        { id: "leg-out", label: "Outbound: Addis Ababa → Hawassa", status: "Confirmed", hoursToDepart: 48, amountEtb: 3600 },
        { id: "leg-ret", label: "Return: Hawassa → Addis Ababa", status: "Confirmed", hoursToDepart: 120, amountEtb: 3600 }
      ]
    },
    {
      id: "BK-2027-8859",
      reference: "ZMN-8859",
      routeLabel: "Addis Ababa → Bahir Dar",
      departDate: "2027-01-05 05:45",
      passengers: [
        { name: "Yohannes Alemu (Demo)", category: "Adult", seatOut: 5, fareOut: 3100, boarded: false }
      ],
      totalEtb: 3100,
      paymentMethod: "CBE Transfer",
      paymentRef: "CBE-772104",
      paymentStatus: "Pending Verification",
      ticketRef: "Pending Finance Review",
      disruptionOffer: {
        active: true,
        reason: "Original 05:45 coach delayed for brake inspection.",
        replacementTrip: "2027-01-05 13:30 — Addis Ababa → Bahir Dar (Seat 18)",
        originalFare: 3100,
        replacementFare: 3450,
        companyCoversDiff: 350,
        decision: "Pending"
      },
      legs: [
        { id: "leg-bdr", label: "Outbound: Addis Ababa → Bahir Dar", status: "Disrupted", hoursToDepart: 18, amountEtb: 3100 }
      ]
    }
  ],

  financeQueue: [
    { id: "PAY-501", bookingRef: "ZMN-8859", passenger: "Yohannes Alemu (Demo)", method: "CBE Transfer", reference: "CBE-772104", amountEtb: 3100, submittedAt: "14:12 EAT", status: "Pending" },
    { id: "PAY-502", bookingRef: "ZMN-8864", passenger: "Tigist Haile (Demo)", method: "Telebirr", reference: "TB-4410982", amountEtb: 2000, submittedAt: "14:25 EAT", status: "Pending" },
    { id: "PAY-500", bookingRef: "ZMN-8841", passenger: "Selamawit Bekele (Demo)", method: "Telebirr", reference: "TB-9940218", amountEtb: 7200, submittedAt: "11:05 EAT", status: "Verified" }
  ],

  expenses: [
    { id: "EXP-201", branch: "Addis Ababa Central", category: "Fuel", amountEtb: 18500, date: "2027-01-04", status: "Approved" },
    { id: "EXP-202", branch: "Addis Ababa Central", category: "Maintenance", amountEtb: 12400, date: "2027-01-05", status: "Pending" },
    { id: "EXP-203", branch: "Hawassa Lakeside", category: "Station Fees", amountEtb: 3200, date: "2027-01-05", status: "Pending" }
  ],

  shifts: [
    { id: "SHF-91", staff: "Mekdes T. (Ticket Agent)", branch: "Addis Ababa Central", window: "05:30 – 13:30", expectedCash: 24000, countedCash: 24000, status: "Reconciled" },
    { id: "SHF-92", staff: "Bereket S. (Ticket Agent)", branch: "Addis Ababa Central", window: "13:30 – 21:30", expectedCash: 16000, countedCash: 15800, status: "Variance (-200 ETB)" }
  ],

  travelUpdates: [
    {
      id: "news-1",
      tag: "Demo Notice",
      date: "Jan 2027",
      title: "Addis Ababa – Hawassa Express Schedule",
      summary: "Morning and afternoon 50-seat coaches now offer unified online and terminal seat selection.",
      image: "assets/hero-coach.jpg"
    },
    {
      id: "news-2",
      tag: "Demo Notice",
      date: "Jan 2027",
      title: "Cross-Border Passport Requirements",
      summary: "Passengers traveling on international corridors must upload a valid passport image during booking.",
      image: "assets/about-passengers.jpg"
    },
    {
      id: "news-3",
      tag: "Demo Notice",
      date: "Jan 2027",
      title: "Luggage Allowance & Station Tagging",
      summary: "21 kg free for adults and 15 kg for children aged 5–12. Excess luggage is weighed and tagged at the station.",
      image: "assets/route-hawassa.jpg"
    }
  ]
};
