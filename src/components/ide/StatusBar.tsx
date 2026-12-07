"use client";

import { Check, GitBranch, SquareTerminal } from "lucide-react";
import { profile } from "@/data/profile";
import { languageOf, type IdeFile } from "@/ide/files";
import { cn } from "@/lib/cn";
import { LocalTime } from "@/components/LocalTime";
import { useIde } from "./IdeContext";

export function StatusBar({ file }: { file: IdeFile | undefined }) {
  const { cursor, bottomOpen, toggleBottom, setMobilePanel } = useIde();
  const language = file ? languageOf[file.ext] : "Plain text";

  return (
    <footer className="flex h-7 shrink-0 items-center gap-0.5 border-t border-border bg-toolbar px-1.5 font-mono text-[11px] text-text-2" role="contentinfo">
      <button
        type="button"
        onClick={() => {
          if (window.innerWidth < 1024) setMobilePanel("terminal");
          else toggleBottom();
        }}
        className={cn("ide-btn h-5 gap-1 px-1.5 text-[11px]", bottomOpen && "ide-btn-active")}
        aria-pressed={bottomOpen}
        aria-label="Toggle terminal"
      >
        <SquareTerminal size={12} aria-hidden />
        <span className="hidden sm:inline">Terminal</span>
      </button>
      <span className="ide-btn h-5 cursor-default gap-1 px-1.5 text-[11px]">
        <GitBranch size={11} aria-hidden />
        main
      </span>
      <span className="ide-btn h-5 cursor-default gap-1 px-1.5 text-[11px] text-green">
        <Check size={12} aria-hidden />
        <span className="hidden sm:inline">No issues</span>
      </span>

      <span className="flex-1" />

      <span className="ide-btn h-5 cursor-default px-1.5 text-[11px] tabular-nums">
        Ln {cursor.line}, Col {cursor.col}
      </span>
      <span className="ide-btn hidden h-5 cursor-default px-1.5 text-[11px] sm:inline-flex">UTF-8</span>
      <span className="ide-btn hidden h-5 cursor-default px-1.5 text-[11px] sm:inline-flex">LF</span>
      <span className="ide-btn h-5 cursor-default px-1.5 text-[11px]">{language}</span>
      <span className="ide-btn hidden h-5 cursor-default px-1.5 text-[11px] md:inline-flex">Flutter</span>
      <span className="ide-btn hidden h-5 cursor-default px-1.5 text-[11px] sm:inline-flex">
        {profile.city} <LocalTime />
      </span>
    </footer>
  );
}
