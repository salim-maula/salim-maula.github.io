import type { IdeFile } from "./files";
import { profile, stats } from "@/data/profile";
import { experience } from "@/data/experience";
import { projects } from "@/data/work";
import { skillGroups, primaryStack } from "@/data/skills";

/**
 * What the device preview shows for a given file. Project files reuse their
 * own abstract screen; everything else gets a purpose-built abstract layout.
 * All labels come from the data files.
 */
export type ScreenLayout =
  | "inbox"
  | "scanner"
  | "workflow"
  | "clock"
  | "reader"
  | "feed"
  | "dashboard"
  | "splash"
  | "profile"
  | "card"
  | "stack"
  | "contact"
  | "web";

export type ScreenSpec = {
  device: "phone" | "pda";
  app: string;
  screen: string;
  layout: ScreenLayout;
  items: string[];
  title?: string;
  subtitle?: string;
  meta?: string[];
};

export function previewFor(file: IdeFile | undefined): ScreenSpec {
  if (!file) return splash();

  switch (file.kind) {
    case "project": {
      const p = projects.find((x) => x.slug === file.ref);
      if (!p) return splash();
      if (p.visual) return { ...p.visual, app: p.name };
      return {
        device: "phone",
        app: p.name,
        screen: p.kind,
        layout: "web",
        items: p.platforms,
        title: p.name,
        subtitle: p.context,
        meta: p.stack.slice(0, 4),
      };
    }
    case "experience": {
      const job = experience.find((x) => x.file === file.ref);
      if (!job) return splash();
      return {
        device: "phone",
        app: "Experience",
        screen: job.company,
        layout: "card",
        items: job.stack.slice(0, 6),
        title: job.role,
        subtitle: job.period,
        meta: [job.location, `${job.points.length || 1} contributions`],
      };
    }
    case "skills": {
      const g = skillGroups.find((x) => x.file === file.ref);
      return {
        device: "phone",
        app: "Skills",
        screen: g?.title ?? "Skills",
        layout: "stack",
        items: g?.items.slice(0, 10) ?? [],
      };
    }
    case "gradle":
      return { device: "phone", app: "Skills", screen: "Core stack", layout: "stack", items: [...primaryStack] };
    case "contact":
      return {
        device: "phone",
        app: "Contact",
        screen: "Get in touch",
        layout: "contact",
        items: ["Email", "LinkedIn", "Phone"],
        title: profile.email,
        subtitle: profile.location,
      };
    case "about":
    case "readme":
      return {
        device: "phone",
        app: "Profile",
        screen: profile.firstName,
        layout: "profile",
        items: ["Flutter", "Android", "iOS", "Architecture", "Production delivery"],
        title: profile.name,
        subtitle: `${profile.role} · ${profile.city}`,
        meta: stats.map((s) => `${s.value} ${s.label}`),
      };
    default:
      return splash();
  }
}

function splash(): ScreenSpec {
  return {
    device: "phone",
    app: "Portfolio",
    screen: "build()",
    layout: "splash",
    items: ["architecture()", "develop()", "integrate()", "ship()", "monitor()"],
    title: profile.name,
    subtitle: `${profile.role} · ${profile.specialty}`,
    meta: stats.map((s) => `${s.value} · ${s.label}`),
  };
}
