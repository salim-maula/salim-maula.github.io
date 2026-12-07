"use client";

import { Boxes, ChevronDown, GitCommitHorizontal, Hammer, ListTree, SearchCode, Smartphone, X } from "lucide-react";
import { experience } from "@/data/experience";
import { profile, stats } from "@/data/profile";
import { projects } from "@/data/work";
import { skillGroups } from "@/data/skills";
import { languageOf, type IdeFile } from "@/ide/files";
import { previewFor } from "@/ide/preview";
import { cn } from "@/lib/cn";
import { AppScreen } from "@/components/device/AppScreen";
import { DeviceFrame } from "@/components/device/DeviceFrame";
import { useIde, type RightTool } from "./IdeContext";

const TOOLS: { id: RightTool; label: string; Icon: typeof Smartphone }[] = [
  { id: "preview", label: "Preview", Icon: Smartphone },
  { id: "structure", label: "Structure", Icon: ListTree },
  { id: "inspector", label: "Inspector", Icon: SearchCode },
  { id: "git", label: "Git", Icon: GitCommitHorizontal },
  { id: "build", label: "Build", Icon: Hammer },
];

/** Vertical tool buttons on the far right, like Android Studio's tool window bar. */
export function ToolStrip({ className }: { className?: string }) {
  const { rightTool, setRightTool, rightOpen, toggleRight } = useIde();
  return (
    <div className={cn("w-9 shrink-0 flex-col items-center gap-1 border-l border-border bg-toolbar py-2", className)} role="toolbar" aria-label="Tool windows" aria-orientation="vertical">
      {TOOLS.map(({ id, label, Icon }) => {
        const activeTool = rightOpen && rightTool === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => {
              if (activeTool) toggleRight();
              else {
                setRightTool(id);
                if (!rightOpen) toggleRight();
              }
            }}
            aria-pressed={activeTool}
            title={label}
            aria-label={label}
            className={cn("grid size-7 place-items-center rounded-[4px] text-text-2 hover:bg-hover hover:text-text-bright", activeTool && "bg-selected text-text-bright")}
          >
            <Icon size={15} aria-hidden />
          </button>
        );
      })}
    </div>
  );
}

export function RightPanel({ file, mobile = false }: { file: IdeFile | undefined; mobile?: boolean }) {
  const { rightTool, setRightTool, toggleRight, setMobilePanel } = useIde();
  const tool = TOOLS.find((t) => t.id === rightTool) ?? TOOLS[0];

  return (
    <>
      <div className="panel-title">
        <span className="flex items-center gap-1.5">
          <tool.Icon size={13} className="text-text-2" aria-hidden />
          {tool.label}
        </span>
        <button type="button" onClick={() => (mobile ? setMobilePanel(null) : toggleRight())} className="ide-btn -mr-1 h-6 px-1" aria-label={`Hide ${tool.label}`}>
          <X size={14} aria-hidden />
        </button>
      </div>
      {mobile ? (
        <div className="flex shrink-0 gap-1 border-b border-border p-1.5" role="tablist" aria-label="Tool windows">
          {TOOLS.map(({ id, label }) => (
            <button key={id} type="button" role="tab" aria-selected={rightTool === id} onClick={() => setRightTool(id)} className={cn("ide-btn h-7 flex-1 justify-center text-[11px]", rightTool === id && "ide-btn-active")}>
              {label}
            </button>
          ))}
        </div>
      ) : null}
      <div className="min-h-0 flex-1 overflow-auto">
        {rightTool === "preview" ? <PreviewPanel file={file} /> : null}
        {rightTool === "structure" ? <StructurePanel file={file} /> : null}
        {rightTool === "inspector" ? <InspectorPanel file={file} /> : null}
        {rightTool === "git" ? <GitPanel /> : null}
        {rightTool === "build" ? <BuildPanel /> : null}
      </div>
    </>
  );
}

/* ---- Preview ---------------------------------------------------------------- */

function PreviewPanel({ file }: { file: IdeFile | undefined }) {
  const spec = previewFor(file);
  const key = file?.path ?? "welcome";
  return (
    <div className="flex h-full flex-col">
      <div className="flex shrink-0 flex-wrap items-center gap-1 border-b border-border px-2 py-1.5">
        {["100%", "Portrait", "Pixel 9 Pro", "API 35"].map((c, i) => (
          <span key={c} className="ide-btn h-6 cursor-default gap-1 px-1.5 text-[11px]">
            {c}
            {i === 0 || i === 2 ? <ChevronDown size={11} className="text-text-2" aria-hidden /> : null}
          </span>
        ))}
      </div>
      <div className="relative flex min-h-0 flex-1 items-start justify-center overflow-auto px-6 py-6" style={{ backgroundImage: "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)", backgroundSize: "16px 16px" }}>
        <div key={key} className={cn("preview-in w-full", spec.device === "pda" ? "max-w-[230px]" : "max-w-[236px]")}>
          <DeviceFrame variant={spec.device} label={`${spec.app}: abstract ${spec.screen} screen`}>
            <AppScreen spec={spec} />
          </DeviceFrame>
        </div>
      </div>
      <p className="shrink-0 border-t border-border px-3 py-1.5 font-mono text-[10.5px] text-text-3">
        {file ? file.name : "Welcome.kt"} → {spec.app} / {spec.screen}
      </p>
    </div>
  );
}

/* ---- Structure -------------------------------------------------------------- */

type Outline = { label: string; kind: "class" | "val" | "fun" | "region" | "obj"; detail?: string };

function outlineFor(file: IdeFile | undefined): Outline[] {
  if (!file) return [];
  switch (file.kind) {
    case "welcome":
      return [{ label: "Portfolio", kind: "class" }, { label: "build()", kind: "fun" }, ...stats.map((s) => ({ label: s.label, kind: "val" as const, detail: s.value }))];
    case "about":
      return [{ label: "SalimMaula", kind: "class", detail: "@Developer" }, { label: "role", kind: "val" }, { label: "location", kind: "val" }, { label: "focus", kind: "val", detail: "List<String>" }, { label: "How I approach engineering", kind: "region" }, { label: "Background", kind: "region" }];
    case "experience": {
      const job = experience.find((x) => x.file === file.ref);
      return job ? [{ label: `${job.file}Experience`, kind: "class", detail: "@Role" }, { label: "company", kind: "val" }, { label: "role", kind: "val" }, { label: "period", kind: "val" }, { label: "stack", kind: "val", detail: `${job.stack.length}` }, ...(job.points.length ? [{ label: "Contributions", kind: "region" as const, detail: `${job.points.length}` }] : [])] : [];
    }
    case "project": {
      const p = projects.find((x) => x.slug === file.ref);
      return p ? [{ label: p.file.replace(/\.[a-z]+$/, ""), kind: "class", detail: p.featured ? "@ProductionApp" : "@Shipped" }, { label: "platforms", kind: "val", detail: `${p.platforms.length}` }, { label: "stack", kind: "val", detail: `${p.stack.length}` }, { label: "links", kind: "val", detail: `${p.links.length}` }, { label: "Overview", kind: "region" }, { label: "Engineering approach", kind: "region", detail: `${p.highlights.length}` }, { label: "Technology", kind: "region" }, { label: "Distribution", kind: "region" }] : [];
    }
    case "skills": {
      const g = skillGroups.find((x) => x.file === file.ref);
      return g ? [{ label: g.file, kind: "obj", detail: "@Module" }, { label: "items", kind: "val", detail: `${g.items.length}` }] : [];
    }
    case "gradle":
      return [{ label: "plugins", kind: "fun" }, { label: "dependencies", kind: "fun" }, { label: "modules", kind: "fun", detail: `${skillGroups.length}` }];
    case "contact":
      return [{ label: "Contact", kind: "obj" }, { label: "EMAIL", kind: "val" }, { label: "LINKEDIN", kind: "val" }, { label: "PHONE", kind: "val" }, { label: "startConversation()", kind: "fun" }];
    case "readme":
      return [{ label: "Metrics", kind: "region" }, { label: "Project structure", kind: "region" }, { label: "Built with", kind: "region" }];
  }
}

const kindGlyph: Record<Outline["kind"], { t: string; c: string }> = {
  class: { t: "C", c: "bg-blue/20 text-blue" },
  obj: { t: "O", c: "bg-blue/20 text-blue" },
  val: { t: "v", c: "bg-purple/20 text-purple" },
  fun: { t: "f", c: "bg-green/20 text-green" },
  region: { t: "§", c: "bg-text-2/20 text-text" },
};

function StructurePanel({ file }: { file: IdeFile | undefined }) {
  const items = outlineFor(file);
  return (
    <ul className="py-1">
      {items.map((it, i) => (
        <li key={`${it.label}-${i}`} className="flex h-[26px] items-center gap-2 px-3 text-[12.5px] hover:bg-hover" style={{ paddingLeft: it.kind === "class" || it.kind === "obj" ? 12 : 28 }}>
          <span className={cn("grid size-4 place-items-center rounded-[3px] font-mono text-[9px] font-semibold", kindGlyph[it.kind].c)} aria-hidden>{kindGlyph[it.kind].t}</span>
          <span className="truncate text-text">{it.label}</span>
          {it.detail ? <span className="ml-auto font-mono text-[10.5px] text-text-3">{it.detail}</span> : null}
        </li>
      ))}
      {items.length === 0 ? <li className="px-3 py-4 text-[12px] text-text-2">Nothing to show</li> : null}
    </ul>
  );
}

/* ---- Inspector -------------------------------------------------------------- */

function rowsFor(file: IdeFile | undefined): [string, React.ReactNode][] {
  if (!file) return [];
  const base: [string, React.ReactNode][] = [["Path", file.path.replace(/^mobile-portfolio\//, "")], ["Language", languageOf[file.ext]]];
  switch (file.kind) {
    case "project": {
      const p = projects.find((x) => x.slug === file.ref);
      if (!p) return base;
      return [...base, ["Name", p.name], ["Type", p.kind], ["Context", p.context], ...(p.year ? [["Period", p.year] as [string, string]] : []), ["Platforms", p.platforms.join(", ")], ["Featured", p.featured ? "true" : "false"], ["Stack", p.stack.join(", ")], ["Links", p.links.length ? p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer noopener" className="mr-2 text-fn hover:underline">{l.label}</a>) : "Internal product"]];
    }
    case "experience": {
      const j = experience.find((x) => x.file === file.ref);
      return j ? [...base, ["Company", j.company], ...(j.companyNote ? [["Note", j.companyNote] as [string, string]] : []), ["Role", j.role], ["Period", j.period], ["Location", j.location], ["Stack", j.stack.join(", ")]] : base;
    }
    case "skills": {
      const g = skillGroups.find((x) => x.file === file.ref);
      return g ? [...base, ["Module", g.title], ["Entries", `${g.items.length}`]] : base;
    }
    case "contact":
      return [...base, ["Email", profile.email], ["Phone", profile.phone], ["LinkedIn", profile.linkedinLabel], ["Location", profile.location], ["Timezone", profile.timezoneLabel]];
    default:
      return [...base, ["Name", profile.name], ["Role", profile.role], ["Specialty", profile.specialty], ["Location", profile.location], ["Availability", profile.availability]];
  }
}

function InspectorPanel({ file }: { file: IdeFile | undefined }) {
  return (
    <dl className="text-[12.5px]">
      {rowsFor(file).map(([k, v]) => (
        <div key={k} className="grid grid-cols-[6.5rem_1fr] gap-3 border-b border-border px-3 py-2">
          <dt className="text-text-2">{k}</dt>
          <dd className="min-w-0 break-words text-text">{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ---- Git: career as a commit log ---------------------------------------------- */

function hash(s: string): string {
  let h = 0x811c9dc5;
  for (const ch of s) h = Math.imul(h ^ ch.charCodeAt(0), 0x01000193) >>> 0;
  return h.toString(16).padStart(8, "0").slice(0, 7);
}

function GitPanel() {
  return (
    <div>
      <div className="flex items-center gap-2 border-b border-border px-3 py-2 text-[12px]">
        <GitCommitHorizontal size={13} className="text-text-2" aria-hidden />
        <span className="text-text-bright">main</span>
        <span className="text-text-3">· {experience.length} commits · career log</span>
      </div>
      <ol className="py-1">
        {experience.map((job, i) => (
          <li key={job.file} className="relative flex gap-3 px-3 py-2 hover:bg-hover">
            <span className="mt-1 flex flex-col items-center">
              <span className={cn("block size-2 rounded-full border", i === 0 ? "border-green bg-green" : "border-text-3")} aria-hidden />
              {i < experience.length - 1 ? <span className="mt-1 block w-px flex-1 bg-border-strong" aria-hidden /> : null}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-[12.5px] text-text-bright">{job.role} — {job.company}</p>
              <p className="mt-0.5 truncate text-[11.5px] text-text-2">{job.summary}</p>
              <p className="mt-1 font-mono text-[10.5px] text-text-3">
                <span className="text-orange">{hash(job.file + job.period)}</span> · {job.period} · {profile.firstName}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/* ---- Build / availability ---------------------------------------------------- */

function BuildPanel() {
  const { run } = useIde();
  return (
    <div className="p-3 text-[12.5px]">
      <p className="font-mono text-green">BUILD SUCCESSFUL</p>
      <p className="mt-1 font-mono text-[11px] text-text-3">{projects.length} tasks · {experience.length} roles · 0 critical errors</p>
      <dl className="mt-4 border-t border-border">
        {stats.map((s) => (
          <div key={s.label} className="flex items-baseline justify-between gap-3 border-b border-border py-2">
            <dt className="text-text-2">{s.label}</dt>
            <dd className="font-mono text-text-bright">{s.value}</dd>
          </div>
        ))}
        <div className="flex items-baseline justify-between gap-3 border-b border-border py-2">
          <dt className="text-text-2">Status</dt>
          <dd className="flex items-center gap-1.5 text-green"><span className="block size-1.5 rounded-full bg-green" aria-hidden />{profile.availability}</dd>
        </div>
      </dl>
      <button type="button" onClick={run} className="ide-btn mt-4 border border-border-strong text-text-bright">
        <Boxes size={13} aria-hidden /> Run build again
      </button>
    </div>
  );
}
