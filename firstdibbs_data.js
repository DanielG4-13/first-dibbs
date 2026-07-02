const DASH = {

  kpis: [
    {
      label: "New Companies This Week",
      value: 34,
      unit: "",
      delta: "+12 vs last week",
      delta_direction: "up",
      icon: "building"
    },
    {
      label: "Notifications Sent",
      value: 2847,
      unit: "",
      delta: "this week",
      delta_direction: "up",
      icon: "bell"
    },
    {
      label: "Email Open Rate",
      value: 34.2,
      unit: "%",
      delta: "+2.1%",
      delta_direction: "up",
      icon: "mail-open"
    },
    {
      label: "Members Active",
      value: 847,
      unit: "",
      delta: "total registered",
      delta_direction: "neutral",
      icon: "users"
    },
    {
      label: "Avg Onboarding Time",
      value: 2.3,
      unit: "d",
      delta: "-0.4d",
      delta_direction: "down-good",
      icon: "clock"
    },
    {
      label: "Match Rate",
      value: 78.4,
      unit: "%",
      delta: "companies matched to members",
      delta_direction: "neutral",
      icon: "target"
    }
  ],

  notifications: [
    {
      id: "NOTIF-7841",
      company: "Lakefront Structural LLC",
      industry: "Construction",
      city: "Chicago",
      state: "IL",
      members_notified: 14,
      opened: 9,
      clicked: 5,
      sent_at: "2026-06-05T08:14:22Z",
      status: "clicked"
    },
    {
      id: "NOTIF-7840",
      company: "Meridian Tax Advisors Inc.",
      industry: "Accounting/CPA",
      city: "Chicago",
      state: "IL",
      members_notified: 11,
      opened: 7,
      clicked: 3,
      sent_at: "2026-06-05T07:52:09Z",
      status: "clicked"
    },
    {
      id: "NOTIF-7839",
      company: "GreenPath IT Solutions LLC",
      industry: "IT Services",
      city: "Chicago",
      state: "IL",
      members_notified: 18,
      opened: 10,
      clicked: 4,
      sent_at: "2026-06-05T07:31:44Z",
      status: "clicked"
    },
    {
      id: "NOTIF-7838",
      company: "Bridgewater Legal Group",
      industry: "Legal Services",
      city: "Chicago",
      state: "IL",
      members_notified: 9,
      opened: 6,
      clicked: 2,
      sent_at: "2026-06-05T06:58:17Z",
      status: "clicked"
    },
    {
      id: "NOTIF-7837",
      company: "Pinnacle Commercial Realty LLC",
      industry: "Commercial Real Estate",
      city: "Chicago",
      state: "IL",
      members_notified: 16,
      opened: 8,
      clicked: 0,
      sent_at: "2026-06-05T06:22:33Z",
      status: "opened"
    },
    {
      id: "NOTIF-7836",
      company: "North Shore HR Partners Inc.",
      industry: "HR/Staffing",
      city: "Chicago",
      state: "IL",
      members_notified: 12,
      opened: 5,
      clicked: 1,
      sent_at: "2026-06-05T05:47:55Z",
      status: "clicked"
    },
    {
      id: "NOTIF-7835",
      company: "Kinzie Marketing Studio LLC",
      industry: "Marketing",
      city: "Chicago",
      state: "IL",
      members_notified: 20,
      opened: 0,
      clicked: 0,
      sent_at: "2026-06-05T04:30:11Z",
      status: "sent"
    },
    {
      id: "NOTIF-7834",
      company: "Chicago Allied Insurance Group",
      industry: "Insurance",
      city: "Chicago",
      state: "IL",
      members_notified: 13,
      opened: 9,
      clicked: 6,
      sent_at: "2026-06-04T22:15:40Z",
      status: "clicked"
    },
    {
      id: "NOTIF-7833",
      company: "Dearborn Financial Advisory LLC",
      industry: "Financial Advisory",
      city: "Chicago",
      state: "IL",
      members_notified: 15,
      opened: 7,
      clicked: 3,
      sent_at: "2026-06-04T20:44:28Z",
      status: "clicked"
    },
    {
      id: "NOTIF-7832",
      company: "Midwest MedStaff Solutions Inc.",
      industry: "Healthcare",
      city: "Chicago",
      state: "IL",
      members_notified: 10,
      opened: 4,
      clicked: 0,
      sent_at: "2026-06-04T18:09:52Z",
      status: "opened"
    }
  ],

  companies: [
    {
      id: "CO-20260601",
      name: "Lakefront Structural LLC",
      industry: "Construction",
      address: "1428 N Clybourn Ave",
      city: "Chicago",
      state: "IL",
      zip: "60610",
      registered_date: "2026-06-01",
      source: "IL SOS",
      status: "active",
      members_matched: 14,
      crime_index: 28,
      lat: 41.9058,
      lng: -87.6494
    },
    {
      id: "CO-20260601B",
      name: "Meridian Tax Advisors Inc.",
      industry: "Accounting/CPA",
      address: "222 W Adams St Suite 1800",
      city: "Chicago",
      state: "IL",
      zip: "60606",
      registered_date: "2026-06-01",
      source: "IL SOS",
      status: "active",
      members_matched: 11,
      crime_index: 14,
      lat: 41.8794,
      lng: -87.6399
    },
    {
      id: "CO-20260602",
      name: "GreenPath IT Solutions LLC",
      industry: "IT Services",
      address: "845 W Madison St Floor 3",
      city: "Chicago",
      state: "IL",
      zip: "60607",
      registered_date: "2026-06-02",
      source: "Cook County",
      status: "notified",
      members_matched: 18,
      crime_index: 33,
      lat: 41.8822,
      lng: -87.6501
    },
    {
      id: "CO-20260602B",
      name: "Bridgewater Legal Group",
      industry: "Legal Services",
      address: "77 W Wacker Dr Suite 4500",
      city: "Chicago",
      state: "IL",
      zip: "60601",
      registered_date: "2026-06-02",
      source: "IL SOS",
      status: "active",
      members_matched: 9,
      crime_index: 11,
      lat: 41.8872,
      lng: -87.6343
    },
    {
      id: "CO-20260602C",
      name: "Pinnacle Commercial Realty LLC",
      industry: "Commercial Real Estate",
      address: "350 N Orleans St Suite 900",
      city: "Chicago",
      state: "IL",
      zip: "60654",
      registered_date: "2026-06-02",
      source: "Cook County",
      status: "notified",
      members_matched: 16,
      crime_index: 19,
      lat: 41.8891,
      lng: -87.6369
    },
    {
      id: "CO-20260603",
      name: "North Shore HR Partners Inc.",
      industry: "HR/Staffing",
      address: "2112 N Halsted St",
      city: "Chicago",
      state: "IL",
      zip: "60614",
      registered_date: "2026-06-03",
      source: "IL SOS",
      status: "matched",
      members_matched: 12,
      crime_index: 22,
      lat: 41.9207,
      lng: -87.6493
    },
    {
      id: "CO-20260603B",
      name: "Kinzie Marketing Studio LLC",
      industry: "Marketing",
      address: "500 W Kinzie St Suite 200",
      city: "Chicago",
      state: "IL",
      zip: "60654",
      registered_date: "2026-06-03",
      source: "USPS",
      status: "geocoded",
      members_matched: 0,
      crime_index: 17,
      lat: 41.8895,
      lng: -87.648
    },
    {
      id: "CO-20260603C",
      name: "Chicago Allied Insurance Group",
      industry: "Insurance",
      address: "161 N Clark St Suite 3200",
      city: "Chicago",
      state: "IL",
      zip: "60601",
      registered_date: "2026-06-03",
      source: "IL SOS",
      status: "active",
      members_matched: 13,
      crime_index: 12,
      lat: 41.8856,
      lng: -87.6315
    },
    {
      id: "CO-20260604",
      name: "Dearborn Financial Advisory LLC",
      industry: "Financial Advisory",
      address: "1 S Dearborn St Floor 20",
      city: "Chicago",
      state: "IL",
      zip: "60603",
      registered_date: "2026-06-04",
      source: "Cook County",
      status: "matched",
      members_matched: 15,
      crime_index: 10,
      lat: 41.8815,
      lng: -87.6298
    },
    {
      id: "CO-20260604B",
      name: "Midwest MedStaff Solutions Inc.",
      industry: "Healthcare",
      address: "3200 N Lake Shore Dr Suite 1100",
      city: "Chicago",
      state: "IL",
      zip: "60657",
      registered_date: "2026-06-04",
      source: "IL SOS",
      status: "notified",
      members_matched: 10,
      crime_index: 24,
      lat: 41.9387,
      lng: -87.6406
    },
    {
      id: "CO-20260505",
      name: "Wicker Park Design Build Inc.",
      industry: "Construction",
      address: "1659 N Milwaukee Ave",
      city: "Chicago",
      state: "IL",
      zip: "60647",
      registered_date: "2026-06-05",
      source: "USPS",
      status: "verified",
      members_matched: 0,
      crime_index: 38,
      lat: 41.9107,
      lng: -87.6768
    },
    {
      id: "CO-20260505B",
      name: "Fulton Market Accounting LLC",
      industry: "Accounting/CPA",
      address: "1000 W Fulton Market Suite 300",
      city: "Chicago",
      state: "IL",
      zip: "60607",
      registered_date: "2026-06-05",
      source: "IL SOS",
      status: "pending",
      members_matched: 0,
      crime_index: 29,
      lat: 41.8864,
      lng: -87.6527
    }
  ],

  members: [
    {
      id: "MEM-1001",
      name: "Atlas Accounting Group",
      industry: "Accounting/CPA",
      contact: "James Kowalski <j.kowalski@atlasaccounting.com>",
      location: "River North",
      radius_miles: 10,
      industries_watching: ["Construction", "IT Services", "Marketing", "HR/Staffing", "Healthcare"],
      notifications_received: 312,
      leads_claimed: 47,
      active: true,
      joined_date: "2024-03-15",
      lat: 41.8971,
      lng: -87.6312
    },
    {
      id: "MEM-1002",
      name: "Crenshaw & Dolan Law",
      industry: "Legal Services",
      contact: "Patricia Dolan <pdolan@crenshawdolan.com>",
      location: "The Loop",
      radius_miles: 5,
      industries_watching: ["Construction", "Commercial Real Estate", "Financial Advisory", "Insurance"],
      notifications_received: 198,
      leads_claimed: 29,
      active: true,
      joined_date: "2024-05-02",
      lat: 41.882,
      lng: -87.627
    },
    {
      id: "MEM-1003",
      name: "Nexus IT Consulting LLC",
      industry: "IT Services",
      contact: "Derek Huang <d.huang@nexusitchi.com>",
      location: "Wicker Park",
      radius_miles: 15,
      industries_watching: ["Construction", "Legal Services", "Accounting/CPA", "Marketing", "Healthcare", "HR/Staffing"],
      notifications_received: 441,
      leads_claimed: 63,
      active: true,
      joined_date: "2024-01-20",
      lat: 41.9082,
      lng: -87.6774
    },
    {
      id: "MEM-1004",
      name: "Benchmark Commercial Realty",
      industry: "Commercial Real Estate",
      contact: "Sandra Reyes <sreyes@benchmarkchi.com>",
      location: "Lincoln Park",
      radius_miles: 10,
      industries_watching: ["Construction", "IT Services", "Marketing", "Financial Advisory"],
      notifications_received: 267,
      leads_claimed: 38,
      active: true,
      joined_date: "2024-06-11",
      lat: 41.9248,
      lng: -87.644
    },
    {
      id: "MEM-1005",
      name: "Midwest Risk & Insurance",
      industry: "Insurance",
      contact: "Tom Baxter <t.baxter@midwestrisk.com>",
      location: "Fulton Market",
      radius_miles: 10,
      industries_watching: ["Construction", "Healthcare", "Commercial Real Estate", "HR/Staffing"],
      notifications_received: 289,
      leads_claimed: 41,
      active: true,
      joined_date: "2024-02-28",
      lat: 41.8864,
      lng: -87.6527
    },
    {
      id: "MEM-1006",
      name: "Elevation Marketing Partners",
      industry: "Marketing",
      contact: "Alicia Vang <avang@elevationmktg.com>",
      location: "West Loop",
      radius_miles: 5,
      industries_watching: ["IT Services", "Legal Services", "Accounting/CPA", "Financial Advisory"],
      notifications_received: 175,
      leads_claimed: 22,
      active: true,
      joined_date: "2024-08-14",
      lat: 41.883,
      lng: -87.6501
    },
    {
      id: "MEM-1007",
      name: "Cornerstone Financial Advisors",
      industry: "Financial Advisory",
      contact: "Michael Osei <m.osei@cornerstonefa.com>",
      location: "Gold Coast",
      radius_miles: 5,
      industries_watching: ["Construction", "Commercial Real Estate", "Insurance", "HR/Staffing"],
      notifications_received: 221,
      leads_claimed: 33,
      active: true,
      joined_date: "2024-04-07",
      lat: 41.9042,
      lng: -87.629
    },
    {
      id: "MEM-1008",
      name: "TalentBridge HR Solutions",
      industry: "HR/Staffing",
      contact: "Renee Carter <rcarter@talentbridgehr.com>",
      location: "Andersonville",
      radius_miles: 15,
      industries_watching: ["Healthcare", "IT Services", "Marketing", "Legal Services", "Construction"],
      notifications_received: 388,
      leads_claimed: 55,
      active: true,
      joined_date: "2023-11-30",
      lat: 41.974,
      lng: -87.667
    },
    {
      id: "MEM-1009",
      name: "Lakeview Health Consulting",
      industry: "Healthcare",
      contact: "Dr. Angela Torres <a.torres@lakeviewhc.com>",
      location: "Lakeview",
      radius_miles: 2,
      industries_watching: ["Healthcare", "HR/Staffing"],
      notifications_received: 94,
      leads_claimed: 18,
      active: true,
      joined_date: "2025-01-12",
      lat: 41.943,
      lng: -87.654
    },
    {
      id: "MEM-1010",
      name: "Sterling Build Partners LLC",
      industry: "Construction",
      contact: "Greg Mullen <g.mullen@sterlingbuild.com>",
      location: "Bridgeport",
      radius_miles: 10,
      industries_watching: ["Construction", "Commercial Real Estate", "Legal Services"],
      notifications_received: 462,
      leads_claimed: 71,
      active: false,
      joined_date: "2023-09-05",
      lat: 41.8318,
      lng: -87.6535
    }
  ],

  onboarding_pipeline: [
    { stage: "Received",         order: 1, count: 12, color: "#6366f1" },
    { stage: "Verified",         order: 2, count: 9,  color: "#3b82f6" },
    { stage: "Geo-coded",        order: 3, count: 7,  color: "#06b6d4" },
    { stage: "Industry Matched", order: 4, count: 6,  color: "#10b981" },
    { stage: "Notified",         order: 5, count: 5,  color: "#f59e0b" },
    { stage: "Active",           order: 6, count: 34, color: "#22c55e" }
  ],

  data_sources: [
    {
      id: "DS-001",
      name: "IL Secretary of State",
      type: "open",
      protocol: "REST",
      new_per_week: 340,
      last_sync: "5 min ago",
      last_sync_ts: "2026-06-05T10:47:00Z",
      status: "connected",
      description: "New business entity registrations for the state of Illinois"
    },
    {
      id: "DS-002",
      name: "Cook County Business Licenses",
      type: "open",
      protocol: "REST",
      new_per_week: 124,
      last_sync: "12 min ago",
      last_sync_ts: "2026-06-05T10:40:00Z",
      status: "connected",
      description: "County-level business license filings and renewals"
    },
    {
      id: "DS-003",
      name: "USPS Address Validation",
      type: "API key",
      protocol: "REST",
      new_per_week: null,
      last_sync: "continuous",
      last_sync_ts: null,
      status: "connected",
      description: "Validates and standardizes mailing addresses for all ingested companies"
    },
    {
      id: "DS-004",
      name: "Google Maps Geocoding",
      type: "API key",
      protocol: "REST",
      new_per_week: null,
      last_sync: "continuous",
      last_sync_ts: null,
      status: "connected",
      description: "Converts validated addresses to latitude/longitude coordinates for geospatial matching"
    },
    {
      id: "DS-005",
      name: "FBI / City Crime Statistics",
      type: "open",
      protocol: "batch",
      new_per_week: null,
      last_sync: "1 day ago",
      last_sync_ts: "2026-06-04T02:00:00Z",
      status: "connected",
      description: "Weekly crime index scores by Chicago census tract used to enrich company profiles"
    },
    {
      id: "DS-006",
      name: "Internal Encrypted DB",
      type: "private",
      protocol: "AES-256",
      new_per_week: null,
      last_sync: "continuous",
      last_sync_ts: null,
      status: "connected",
      description: "Encrypted internal store for member profiles, notification history, and lead activity"
    }
  ],

  analytics: {
    notifications_by_day: [
      { day: "Mon", date: "2026-06-01", count: 387 },
      { day: "Tue", date: "2026-06-02", count: 421 },
      { day: "Wed", date: "2026-06-03", count: 398 },
      { day: "Thu", date: "2026-06-04", count: 465 },
      { day: "Fri", date: "2026-06-05", count: 312 },
      { day: "Sat", date: "2026-05-31", count: 284 },
      { day: "Sun", date: "2026-05-30", count: 301 }
    ],

    by_industry: [
      { industry: "Construction",          companies: 74, members_matched: 68 },
      { industry: "IT Services",           companies: 58, members_matched: 51 },
      { industry: "Legal Services",        companies: 47, members_matched: 39 },
      { industry: "Accounting/CPA",        companies: 43, members_matched: 38 },
      { industry: "Marketing",             companies: 39, members_matched: 28 },
      { industry: "Commercial Real Estate",companies: 33, members_matched: 27 },
      { industry: "HR/Staffing",           companies: 29, members_matched: 24 },
      { industry: "Healthcare",            companies: 22, members_matched: 17 }
    ],

    geographic_zones: [
      { neighborhood: "The Loop",      companies: 52, coverage_pct: 94 },
      { neighborhood: "River North",   companies: 38, coverage_pct: 89 },
      { neighborhood: "West Loop",     companies: 41, coverage_pct: 87 },
      { neighborhood: "Wicker Park",   companies: 27, coverage_pct: 82 },
      { neighborhood: "Lincoln Park",  companies: 31, coverage_pct: 85 },
      { neighborhood: "Fulton Market", companies: 24, coverage_pct: 79 },
      { neighborhood: "Lakeview",      companies: 19, coverage_pct: 74 },
      { neighborhood: "Bridgeport",    companies: 14, coverage_pct: 61 }
    ],

    engagement_trend: [
      { week: "Week 1", week_start: "2026-05-12", open_rate: 29.8, click_rate: 9.1 },
      { week: "Week 2", week_start: "2026-05-19", open_rate: 31.4, click_rate: 10.3 },
      { week: "Week 3", week_start: "2026-05-26", open_rate: 32.1, click_rate: 11.0 },
      { week: "Week 4", week_start: "2026-06-02", open_rate: 34.2, click_rate: 12.4 }
    ]
  },

  security: {
    oauth2_status: "active",
    token_expiry: "2026-06-05T18:00:00Z",
    endpoints_protected: 47,
    last_pen_test: "2026-05-01",
    vulnerabilities_found: 23,
    resolved: 23,
    sla_uptime: "99.7%",
    incident_log: [
      {
        id: "INC-2026-041",
        date: "2026-04-18",
        type: "Brute Force Attempt",
        severity: "medium",
        description: "Repeated failed OAuth2 token requests from a single IP block in Eastern Europe",
        resolution: "IP range blocked via WAF rule; no data accessed",
        status: "resolved"
      },
      {
        id: "INC-2026-029",
        date: "2026-03-07",
        type: "Expired SSL Certificate",
        severity: "low",
        description: "SSL cert for internal webhook endpoint lapsed by 2 hours before auto-renewal triggered",
        resolution: "Certificate renewed; auto-renewal window moved up by 48 hours",
        status: "resolved"
      },
      {
        id: "INC-2026-012",
        date: "2026-01-22",
        type: "Unauthorized API Probe",
        severity: "low",
        description: "Unauthenticated scan of public-facing API endpoints detected; no sensitive endpoints reached",
        resolution: "Rate limiting tightened; scan source blocked; security review completed",
        status: "resolved"
      }
    ]
  },

  ticker: [
    {
      id: "TICK-001",
      ts: "2026-06-05T10:52:11Z",
      type: "registration",
      message: "New company registered: Fulton Market Accounting LLC (Accounting/CPA) — sourced from IL Secretary of State"
    },
    {
      id: "TICK-002",
      ts: "2026-06-05T10:49:38Z",
      type: "notification",
      message: "14 members in River North & Loop notified about Lakefront Structural LLC — Construction, 60610"
    },
    {
      id: "TICK-003",
      ts: "2026-06-05T10:47:02Z",
      type: "sync",
      message: "IL Secretary of State sync complete — 8 new entities ingested, pipeline updated"
    },
    {
      id: "TICK-004",
      ts: "2026-06-05T10:44:15Z",
      type: "claim",
      message: "Nexus IT Consulting LLC (Wicker Park) claimed lead on GreenPath IT Solutions LLC"
    },
    {
      id: "TICK-005",
      ts: "2026-06-05T10:41:30Z",
      type: "geocoding",
      message: "Address geo-coded: 1659 N Milwaukee Ave, Wicker Park — lat 41.9126, lng -87.6729"
    },
    {
      id: "TICK-006",
      ts: "2026-06-05T10:38:44Z",
      type: "sync",
      message: "Cook County Business Licenses sync — 3 new filings added to onboarding pipeline"
    },
    {
      id: "TICK-007",
      ts: "2026-06-05T10:35:57Z",
      type: "claim",
      message: "Atlas Accounting Group (River North) claimed lead on Meridian Tax Advisors Inc."
    },
    {
      id: "TICK-008",
      ts: "2026-06-05T10:33:20Z",
      type: "notification",
      message: "NOTIF-7840 opened by 7 members — Meridian Tax Advisors Inc., Accounting/CPA, 60606"
    },
    {
      id: "TICK-009",
      ts: "2026-06-05T10:29:05Z",
      type: "security",
      message: "OAuth2 token refresh completed — 47 protected endpoints verified active, no anomalies"
    },
    {
      id: "TICK-010",
      ts: "2026-06-05T10:25:48Z",
      type: "registration",
      message: "New company registered: Wicker Park Design Build Inc. (Construction) — sourced via USPS address validation"
    },
    {
      id: "TICK-011",
      ts: "2026-06-05T10:21:14Z",
      type: "geocoding",
      message: "Crime index scored for 3 new companies in Lincoln Park & Lakeview — avg index: 23/100"
    },
    {
      id: "TICK-012",
      ts: "2026-06-05T10:17:33Z",
      type: "claim",
      message: "TalentBridge HR Solutions (Andersonville) claimed lead on North Shore HR Partners Inc."
    }
  ]

};
