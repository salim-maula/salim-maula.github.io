/**
 * The four capability areas behind every app. Rendered as a system map in the
 * "Engineering mobile products" section. Every item here also appears in
 * skills.ts, experience.ts or profile.ts; this file only groups them.
 */
export type Capability = {
  index: string;
  slug: string;
  title: string;
  /** Layer annotation printed in mono next to the title. */
  layer: string;
  summary: string;
  items: string[];
};

export const capabilities: Capability[] = [
  {
    index: "01",
    slug: "architecture",
    title: "Architecture",
    layer: "Domain layer",
    summary:
      "Feature-first Clean Architecture so business logic survives the next redesign and a growing codebase stays navigable.",
    items: [
      "Clean Architecture",
      "Repository",
      "Use Case",
      "Either / dartz",
      "Feature-first architecture",
      "GetX / BLoC / Cubit",
    ],
  },
  {
    index: "02",
    slug: "networking",
    title: "Production networking",
    layer: "Data layer",
    summary:
      "A Dio interceptor layer with JWT auth, token refresh, retry and connectivity guards, plus real-time channels over Socket.IO.",
    items: [
      "Dio",
      "JWT authentication",
      "Token refresh",
      "Retry handling",
      "Connectivity guards",
      "Socket.IO",
      "REST API",
    ],
  },
  {
    index: "03",
    slug: "hardware",
    title: "Real hardware",
    layer: "Platform layer",
    summary:
      "One scanning layer that behaves across Zebra, Honeywell and Urovo PDAs: native Intent, DataWedge, keyboard-wedge fallback and camera scanning.",
    items: [
      "Zebra DataWedge",
      "Honeywell",
      "Urovo",
      "PDA barcode scanners",
      "MethodChannel",
      "Camera scanning",
    ],
  },
  {
    index: "04",
    slug: "release",
    title: "Release engineering",
    layer: "Delivery",
    summary:
      "Code signing through store review to post-release monitoring, with OTA patches when a fix cannot wait for a full release.",
    items: [
      "App Store Connect",
      "Google Play Console",
      "TestFlight",
      "Code signing",
      "Provisioning",
      "Review compliance",
      "Crashlytics",
      "Android Vitals",
      "Shorebird OTA",
      "Fastlane",
    ],
  },
];
