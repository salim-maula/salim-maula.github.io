"use client";

import { useEffect, useState } from "react";
import { Check, ChevronDown, X } from "lucide-react";
import { experience } from "@/data/experience";
import { profile, stats } from "@/data/profile";
import { projects } from "@/data/work";
import { allFiles } from "@/ide/files";
import { cn } from "@/lib/cn";
import { useIde, type BottomTab } from "./IdeContext";

const TABS: { id: BottomTab; label: string }[] = [
  { id: "terminal", label: "Terminal" },
  { id: "build", label: "Build" },
  { id: "problems", label: "Problems" },
  { id: "logcat", label: "Logcat" },
];

export function BottomPanel({ mobile = false }: { mobile?: boolean }) {
  const { bottomTab, setBottomTab, toggleBottom, setMobilePanel } = useIde();
  return (
    <div className="flex min-h-0 flex-1 flex-col bg-sidebar">
      <div className="flex h-8 shrink-0 items-center border-b border-border pr-1" role="tablist" aria-label="Bottom panel">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={bottomTab === t.id}
            onClick={() => setBottomTab(t.id)}
            className={cn("relative h-full px-3 text-[12px] text-text-2 hover:text-text-bright", bottomTab === t.id && "text-text-bright")}
          >
            {t.label}
            {bottomTab === t.id ? <span aria-hidden className="absolute inset-x-2 bottom-0 h-[2px] bg-blue" /> : null}
          </button>
        ))}
        <span className="flex-1" />
        <button type="button" onClick={() => (mobile ? setMobilePanel(null) : toggleBottom())} className="ide-btn h-6 px-1" aria-label="Hide panel">
          {mobile ? <X size={14} aria-hidden /> : <ChevronDown size={14} aria-hidden />}
        </button>
      </div>
      <div className="min-h-0 flex-1 overflow-auto p-3 font-mono text-[12px] leading-[1.7]">
        {bottomTab === "terminal" ? <Terminal /> : null}
        {bottomTab === "build" ? <BuildConsole /> : null}
        {bottomTab === "problems" ? <Problems /> : null}
        {bottomTab === "logcat" ? <Logcat /> : null}
      </div>
    </div>
  );
}

const PROMPT = "~/mobile-portfolio";

function Terminal() {
  const lines: [string, string][] = [
    ["whoami", "salim-maula"],
    ["role", "mobile-developer"],
    ["location", "jakarta-indonesia"],
    ["stack", "flutter android ios"],
    ["status", "available"],
  ];
  return (
    <div>
      {lines.map(([cmd, out]) => (
        <div key={cmd}>
          <p><span className="text-green">{PROMPT}</span> <span className="text-text-3">$</span> <span className="text-text-bright">{cmd}</span></p>
          <p className="text-text">{out}</p>
        </div>
      ))}
      <p><span className="text-green">{PROMPT}</span> <span className="text-text-3">$</span> <span className="caret ml-1" aria-hidden /></p>
    </div>
  );
}

function BuildConsole() {
  const { runCount } = useIde();
  const steps = [
    "> Task :app:preBuild UP-TO-DATE",
    "> Task :app:compileKotlin",
    `> Task :app:processProfile — ${profile.name}`,
    `> Task :app:bundleProjects — ${projects.length} products`,
    `> Task :app:bundleExperience — ${experience.length} roles`,
    "> Task :app:signRelease",
    "> Task :app:assembleRelease",
  ];
  const [shown, setShown] = useState(steps.length);

  useEffect(() => {
    if (runCount === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(steps.length);
      return;
    }
    setShown(0);
    const timers = steps.map((_, i) => window.setTimeout(() => setShown(i + 1), 120 + i * 140));
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runCount]);

  const done = shown >= steps.length;
  return (
    <div>
      <p className="text-text-3">{`Executing tasks: [:app:assembleRelease]${runCount ? ` (run ${runCount})` : ""}`}</p>
      {steps.slice(0, shown).map((s) => (
        <p key={s} className="text-text">{s}</p>
      ))}
      {done ? (
        <>
          <p className="mt-2 text-green">BUILD SUCCESSFUL in 4s</p>
          <p className="text-text-3">{steps.length} actionable tasks: {steps.length - 1} executed, 1 up-to-date</p>
          <div className="mt-3 grid max-w-md grid-cols-2 gap-x-6 gap-y-1 border-t border-border pt-3">
            {stats.map((s) => (
              <p key={s.label}><span className="text-text-bright">{s.value}</span> <span className="text-text-2">{s.label.toLowerCase()}</span></p>
            ))}
            <p><span className="text-text-bright">0</span> <span className="text-text-2">critical errors</span></p>
          </div>
        </>
      ) : (
        <p className="text-text-2">Building<span className="caret ml-1" aria-hidden /></p>
      )}
    </div>
  );
}

function Problems() {
  return (
    <div className="flex items-start gap-2">
      <Check size={14} className="mt-1 text-green" aria-hidden />
      <div>
        <p className="text-text-bright">No problems found in mobile-portfolio</p>
        <p className="text-text-3">0 errors · 0 warnings · {allFiles.length} files inspected</p>
      </div>
    </div>
  );
}

function Logcat() {
  const rows = projects.map((p) => {
    const level = p.links.length ? "I" : "D";
    const tag = p.links.length ? "Store" : "Internal";
    const msg = p.links.length ? `${p.name}: published — ${p.links.map((l) => l.label).join(", ")}` : `${p.name}: ${p.platforms.join(" / ")} — internal product`;
    return { level, tag, msg };
  });
  return (
    <div>
      {rows.map((r, i) => (
        <p key={i} className="whitespace-nowrap">
          <span className="text-text-3">{String(i + 1).padStart(2, "0")}</span>{"  "}
          <span className={cn("font-semibold", r.level === "I" ? "text-blue" : "text-text-2")}>{r.level}/{r.tag.padEnd(8)}</span>{" "}
          <span className="text-text">{r.msg}</span>
        </p>
      ))}
    </div>
  );
}
