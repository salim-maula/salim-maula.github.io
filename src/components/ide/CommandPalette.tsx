"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Search } from "lucide-react";
import { allFiles, fileByKind, PROJECT_NAME } from "@/ide/files";
import { cn } from "@/lib/cn";
import { FileIcon } from "./FileIcon";
import { useIde } from "./IdeContext";

type Item = { id: string; label: string; hint: string; run: () => void; ext?: (typeof allFiles)[number]["ext"] };

export function CommandPalette() {
  const ide = useIde();
  const { paletteOpen, setPaletteOpen, openFile } = ide;
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const reduce = useReducedMotion();

  const commands = useMemo<Item[]>(() => {
    const open = (kind: Parameters<typeof fileByKind>[0]) => () => {
      const f = fileByKind(kind);
      if (f) openFile(f.path);
    };
    return [
      { id: "about", label: "Open About", hint: "app/profile", run: open("about") },
      { id: "experience", label: "Open Experience", hint: "app/experience", run: open("experience") },
      { id: "projects", label: "Open Projects", hint: "app/projects", run: open("project") },
      { id: "skills", label: "Open Skills", hint: "app/skills", run: open("gradle") },
      { id: "contact", label: "Open Contact", hint: "app/contact", run: open("contact") },
      { id: "terminal", label: "Toggle Terminal", hint: "bottom panel", run: () => { if (window.innerWidth < 1024) ide.setMobilePanel(ide.mobilePanel === "terminal" ? null : "terminal"); else ide.toggleBottom(); setPaletteOpen(false); } },
      { id: "preview", label: "Toggle Device Preview", hint: "tool window", run: () => { if (window.innerWidth < 1024) ide.setMobilePanel(ide.mobilePanel === "preview" ? null : "preview"); else ide.toggleRight(); setPaletteOpen(false); } },
      { id: "run", label: "Run", hint: "build console", run: () => { ide.run(); setPaletteOpen(false); } },
    ];
  }, [ide, openFile, setPaletteOpen]);

  const files = useMemo<Item[]>(
    () => allFiles.map((f) => ({ id: f.path, label: f.name, hint: f.path.replace(`${PROJECT_NAME}/`, ""), ext: f.ext, run: () => openFile(f.path) })),
    [openFile],
  );

  const q = query.trim().toLowerCase();
  const match = (it: Item) => !q || it.label.toLowerCase().includes(q) || it.hint.toLowerCase().includes(q);
  const results = [...commands.filter(match), ...files.filter(match)];

  useEffect(() => {
    if (paletteOpen) {
      setQuery("");
      setIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [paletteOpen]);

  useEffect(() => setIndex(0), [q]);

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setIndex((i) => Math.min(results.length - 1, i + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setIndex((i) => Math.max(0, i - 1)); }
    else if (e.key === "Enter") { e.preventDefault(); results[index]?.run(); }
  };

  return (
    <AnimatePresence>
      {paletteOpen ? (
        <motion.div
          className="fixed inset-0 z-[60] flex items-start justify-center bg-black/50 p-4 pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.15 }}
          onClick={() => setPaletteOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Search everywhere"
            className="w-full max-w-xl overflow-hidden rounded-[8px] border border-border-strong bg-toolbar shadow-2xl"
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2 border-b border-border px-3">
              <Search size={15} className="text-text-2" aria-hidden />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onKey}
                placeholder="Search files and actions…"
                aria-label="Search files and actions"
                aria-controls="palette-results"
                aria-activedescendant={results[index] ? `palette-${results[index].id}` : undefined}
                className="h-11 flex-1 bg-transparent text-[14px] text-text-bright outline-none placeholder:text-text-3"
              />
              <kbd className="rounded-[3px] border border-border-strong px-1.5 font-mono text-[10px] text-text-2">esc</kbd>
            </div>
            <ul id="palette-results" role="listbox" className="max-h-[50vh] overflow-auto py-1">
              {results.length === 0 ? <li className="px-3 py-3 text-[13px] text-text-2">Nothing found</li> : null}
              {results.map((it, i) => (
                <li key={it.id} id={`palette-${it.id}`} role="option" aria-selected={i === index}>
                  <button
                    type="button"
                    onMouseEnter={() => setIndex(i)}
                    onClick={it.run}
                    className={cn("flex h-9 w-full items-center gap-2.5 px-3 text-left text-[13px]", i === index ? "bg-selected text-text-bright" : "text-text")}
                  >
                    {it.ext ? <FileIcon ext={it.ext} /> : <span className="grid size-4 place-items-center rounded-[3px] bg-orange/20 font-mono text-[9px] font-semibold text-orange" aria-hidden>⌘</span>}
                    <span className="truncate">{it.label}</span>
                    <span className="ml-auto truncate font-mono text-[10.5px] text-text-3">{it.hint}</span>
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
