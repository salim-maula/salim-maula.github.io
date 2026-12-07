"use client";

import { ChevronRight } from "lucide-react";
import { crumbs, fileByKind, type IdeFile } from "@/ide/files";
import { FileIcon } from "./FileIcon";
import { FileContent } from "./files";
import { useIde } from "./IdeContext";

export function Editor({ file }: { file: IdeFile | undefined }) {
  const { openFile, setPaletteOpen } = useIde();

  if (!file) {
    const shortcuts: { label: string; hint: string; action: () => void }[] = [
      { label: "Search everywhere", hint: "⌘ K", action: () => setPaletteOpen(true) },
      { label: "Open About.kt", hint: "profile", action: () => { const f = fileByKind("about"); if (f) openFile(f.path); } },
      { label: "Open projects", hint: "app/projects", action: () => { const f = fileByKind("project"); if (f) openFile(f.path); } },
      { label: "Open Contact.kt", hint: "contact", action: () => { const f = fileByKind("contact"); if (f) openFile(f.path); } },
    ];
    return (
      <div className="grid h-full place-items-center p-8">
        <div className="text-center">
          <p className="text-[13px] text-text-2">No files are open</p>
          <ul className="mt-5 space-y-2">
            {shortcuts.map((s) => (
              <li key={s.label}>
                <button type="button" onClick={s.action} className="inline-flex items-center gap-3 text-[13px] text-text hover:text-text-bright">
                  <span className="underline decoration-border-strong underline-offset-4">{s.label}</span>
                  <kbd className="rounded-[3px] border border-border-strong px-1.5 font-mono text-[10px] text-text-2">{s.hint}</kbd>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }

  const parts = crumbs(file.path);

  return (
    <article className="min-h-full">
      <nav className="sticky top-0 z-10 flex h-7 items-center gap-0.5 border-b border-border bg-editor/95 px-3 text-[11.5px] text-text-2 backdrop-blur" aria-label="Breadcrumb">
        {parts.map((p, i) => (
          <span key={i} className="flex items-center gap-0.5">
            {i > 0 ? <ChevronRight size={12} className="text-text-3" aria-hidden /> : null}
            {i === parts.length - 1 ? (
              <span className="flex items-center gap-1.5 text-text-bright">
                <FileIcon ext={file.ext} />
                {p}
              </span>
            ) : (
              <span>{p}</span>
            )}
          </span>
        ))}
      </nav>
      <div className="px-1 sm:px-2">
        <FileContent file={file} />
      </div>
    </article>
  );
}
