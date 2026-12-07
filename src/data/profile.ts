export const profile = {
  name: "Salim Maula Hudzaifah",
  firstName: "Salim",
  lastName: "Maula Hudzaifah",
  role: "Mobile Developer",
  specialty: "Flutter, Android & iOS",
  location: "Jakarta, Indonesia",
  city: "Jakarta",
  coordinates: "06°12'S 106°49'E",
  timezone: "Asia/Jakarta",
  timezoneLabel: "GMT+7",
  availability: "Available for selected freelance work",
  email: "huzaifah956@gmail.com",
  phone: "+62 822 4629 9806",
  phoneHref: "+6282246299806",
  linkedin: "https://linkedin.com/in/salim-maula-hudzaifah-4889281b8",
  linkedinLabel: "linkedin.com/in/salim-maula-hudzaifah-4889281b8",
  github: "https://salim-maula.github.io",
  githubLabel: "salim-maula.github.io",

  /** Hero heading. Only `accent` is coloured. */
  headline: {
    lines: ["Mobile engineer", "building apps", "that survive"],
    accent: "production.",
  },
  heroCopy:
    "Flutter & Android engineer with 4+ years of experience building and shipping production applications across SaaS, logistics, retail, fintech, health and HR.",
  positioning:
    "I build production mobile apps from architecture decisions through store release and post-release monitoring.",
  aboutNarrative:
    "I build and ship mobile products end to end — architecture, development, device integrations, store release and production monitoring.",

  tagline:
    "I build production mobile apps that ship — from architecture decisions through store review and post-release monitoring.",
  summary:
    "Mobile Developer with 4+ years of experience building and shipping production Flutter and native Android applications, with 8+ apps published to the Apple App Store and Google Play across omnichannel SaaS, logistics, retail, fintech, health, and HR.",
  summaryExtended:
    "I own the full release lifecycle end to end — architecture decisions, code signing, store submission, review compliance, and post-release monitoring. Today I lead technology and architecture choices for a small mobile team, with deep experience in Clean Architecture, GetX and BLoC state management, real-time communication with Socket.IO, and rugged PDA barcode scanner integration.",

  seo: {
    title: "Salim Maula Hudzaifah — Mobile Developer",
    description:
      "Mobile Developer based in Jakarta specializing in Flutter, Android, iOS, production application architecture, hardware integration and end-to-end mobile app delivery.",
  },
} as const;

export const industries = [
  "Omnichannel SaaS",
  "Logistics",
  "Warehouse / WMS",
  "Retail",
  "Fintech",
  "Health",
  "HR / Attendance",
] as const;

export const stats = [
  { value: "4+", label: "Years shipping mobile" },
  { value: "8+", label: "Apps shipped" },
  { value: "6", label: "Industries served" },
  { value: "iOS + Android", label: "End-to-end release ownership" },
] as const;

export const principles = [
  {
    title: "Architecture first",
    body: "Clean Architecture with Repository, Use Case, and Either (dartz) patterns — so business logic survives the next redesign and a growing feature codebase stays navigable.",
  },
  {
    title: "Own the whole release",
    body: "Code signing, provisioning, TestFlight, store listings, review compliance, phased rollout, then Android Vitals and Crashlytics after launch. Shipping is part of the job, not a handoff.",
  },
  {
    title: "Built for real hardware",
    body: "Warehouse PDAs from Zebra, Honeywell and Urovo behave differently. A hybrid scanning layer with native Intent, DataWedge, keyboard-wedge fallback and camera scanning keeps one app working across all of them.",
  },
  {
    title: "Fix without waiting",
    body: "Shorebird OTA patching, dev/prod flavors, and a Dio interceptor layer with JWT auth, retry and connectivity guards — fixes reach users without a full store release.",
  },
] as const;

/** Tiny build-plate labels used in the footer and hero. Decorative. */
export const buildPlate = ["BUILD / MOBILE / 2026", `JKT — ${profile.coordinates}`, "PRODUCTION READY"] as const;
