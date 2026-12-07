"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useMemo, useState } from "react";
import { defaultOpenFolders, defaultTabs, filesByPath, findFile } from "@/ide/files";
import { BottomPanel } from "./BottomPanel";
import { Editor } from "./Editor";
import { EditorTabs } from "./EditorTabs";
import { IdeContext, type BottomTab, type IdeContextValue, type MobilePanel, type RightTool } from "./IdeContext";
import { MobileNav } from "./MobileNav";

/* Framer Motion only lives in these two; loading them on first use keeps it out of the initial bundle. */
const CommandPalette = dynamic(() => import("./CommandPalette").then((m) => m.CommandPalette), { ssr: false });
const MobilePanels = dynamic(() => import("./MobilePanels").then((m) => m.MobilePanels), { ssr: false });
import { ProjectExplorer } from "./ProjectExplorer";
import { Resizer } from "./Resizer";
import { RightPanel, ToolStrip } from "./RightPanel";
import { StatusBar } from "./StatusBar";
import { TopBar } from "./TopBar";

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Parent folders of a file path, so opening a file also expands its tree. */
function ancestors(path: string): string[] {
  const parts = path.split("/");
  return parts.slice(0, -1).map((_, i) => parts.slice(0, i + 1).join("/"));
}

export function IdeShell() {
  const [tabs, setTabs] = useState<string[]>(defaultTabs);
  const [active, setActiveState] = useState<string | null>(defaultTabs[0]);
  const [openFolders, setOpenFolders] = useState<Set<string>>(() => new Set(defaultOpenFolders));
  const [rightTool, setRightTool] = useState<RightTool>("preview");
  const [rightOpen, setRightOpen] = useState(true);
  const [bottomOpen, setBottomOpen] = useState(false);
  const [bottomTab, setBottomTab] = useState<BottomTab>("terminal");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [mobilePanel, setMobilePanel] = useState<MobilePanel>(null);
  const [cursor, setCursor] = useState({ line: 1, col: 1 });
  const [runCount, setRunCount] = useState(0);
  const [leftWidth, setLeftWidth] = useState(264);
  const [rightWidth, setRightWidth] = useState(372);
  const [bottomHeight, setBottomHeight] = useState(224);
  const [paletteEverOpened, setPaletteEverOpened] = useState(false);
  const [mobileEverOpened, setMobileEverOpened] = useState(false);

  const setActive = useCallback((path: string) => {
    setActiveState(path);
    setCursor({ line: 1, col: 1 });
  }, []);

  const openFile = useCallback(
    (path: string) => {
      if (!filesByPath.has(path)) return;
      setTabs((t) => (t.includes(path) ? t : [...t, path]));
      setOpenFolders((s) => {
        const next = new Set(s);
        ancestors(path).forEach((a) => next.add(a));
        return next;
      });
      setActive(path);
      setMobilePanel((p) => (p === "explorer" ? null : p));
      setPaletteOpen(false);
    },
    [setActive],
  );

  const closeTab = useCallback(
    (path: string) => {
      setTabs((t) => {
        const idx = t.indexOf(path);
        const next = t.filter((p) => p !== path);
        if (active === path) {
          const fallback = next[Math.max(0, idx - 1)] ?? null;
          setActiveState(fallback);
        }
        return next;
      });
    },
    [active],
  );

  const toggleFolder = useCallback((path: string) => {
    setOpenFolders((s) => {
      const next = new Set(s);
      if (next.has(path)) next.delete(path);
      else next.add(path);
      return next;
    });
  }, []);

  const toggleBottom = useCallback((tab?: BottomTab) => {
    if (tab) setBottomTab(tab);
    setBottomOpen((o) => (tab ? true : !o));
  }, []);

  const run = useCallback(() => {
    setRunCount((n) => n + 1);
    setBottomTab("build");
    setBottomOpen(true);
    setMobilePanel((p) => (window.innerWidth < 1024 ? "terminal" : p));
  }, []);

  /* Deep links: #/mobile-portfolio/app/projects/Walt.kt, on load and on every hash change */
  useEffect(() => {
    const apply = () => {
      const fromHash = decodeURIComponent(window.location.hash.replace(/^#\/?/, ""));
      if (fromHash && filesByPath.has(fromHash)) openFile(fromHash);
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, [openFile]);

  useEffect(() => {
    if (!active) return;
    window.history.replaceState(null, "", `#/${active}`);
  }, [active]);

  /* Keyboard: ⌘K / Ctrl+K palette, Escape closes overlays */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((o) => !o);
      } else if (e.key === "Escape") {
        setPaletteOpen(false);
        setMobilePanel(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    if (paletteOpen) setPaletteEverOpened(true);
    if (mobilePanel) setMobileEverOpened(true);
    document.body.style.overflow = mobilePanel || paletteOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobilePanel, paletteOpen]);

  const value = useMemo<IdeContextValue>(
    () => ({
      tabs, active, openFolders, rightTool, rightOpen, bottomOpen, bottomTab, paletteOpen, mobilePanel, cursor, runCount,
      openFile, closeTab, setActive, toggleFolder, setRightTool,
      toggleRight: () => setRightOpen((o) => !o),
      toggleBottom, setBottomTab, setPaletteOpen, setMobilePanel, setCursor, run,
    }),
    [tabs, active, openFolders, rightTool, rightOpen, bottomOpen, bottomTab, paletteOpen, mobilePanel, cursor, runCount, openFile, closeTab, setActive, toggleFolder, toggleBottom, run],
  );

  const activeFile = active ? findFile(active) : undefined;

  return (
    <IdeContext.Provider value={value}>
      <div className="flex h-dvh flex-col overflow-hidden bg-editor text-text">
        <TopBar />

        <div className="flex min-h-0 flex-1">
          {/* Left: project explorer (desktop) */}
          <aside className="hidden shrink-0 flex-col bg-sidebar lg:flex" style={{ width: leftWidth }} aria-label="Project">
            <ProjectExplorer />
          </aside>
          <Resizer axis="x" className="hidden lg:block" onDelta={(d) => setLeftWidth((w) => clamp(w + d, 200, 420))} />

          {/* Center: editor */}
          <main id="main" className="flex min-w-0 flex-1 flex-col bg-editor">
            <EditorTabs />
            <div className="min-h-0 flex-1 overflow-auto">
              <Editor file={activeFile} />
            </div>
            {bottomOpen ? (
              <div className="hidden shrink-0 flex-col lg:flex" style={{ height: bottomHeight }}>
                <Resizer axis="y" onDelta={(d) => setBottomHeight((h) => clamp(h - d, 120, 480))} />
                <BottomPanel />
              </div>
            ) : null}
          </main>

          {/* Right: tool window + strip (desktop) */}
          {rightOpen ? (
            <>
              <Resizer axis="x" className="hidden lg:block" onDelta={(d) => setRightWidth((w) => clamp(w - d, 300, 520))} />
              <aside className="hidden shrink-0 flex-col bg-sidebar lg:flex" style={{ width: rightWidth }} aria-label="Tool window">
                <RightPanel file={activeFile} />
              </aside>
            </>
          ) : null}
          <ToolStrip className="hidden lg:flex" />
        </div>

        <MobileNav />
        <StatusBar file={activeFile} />

        {mobileEverOpened ? <MobilePanels file={activeFile} /> : null}

        {paletteEverOpened ? <CommandPalette /> : null}
      </div>
    </IdeContext.Provider>
  );
}
