"use client";

import Image from "next/image";
import { Check, ChevronDown, FolderClosed, GitBranch, Play, Search, Settings2, Smartphone } from "lucide-react";
import { profile } from "@/data/profile";
import { cn } from "@/lib/cn";
import avatar from "@/assets/salim-avatar.webp";
import { useIde } from "./IdeContext";

export function TopBar() {
  const { run, runCount, setPaletteOpen, toggleRight, rightOpen } = useIde();

  return (
    <header className="flex h-10 shrink-0 items-center gap-1 border-b border-border bg-toolbar px-2" role="banner">
      <a href="#/mobile-portfolio/Welcome.kt" className="mr-1 flex h-7 items-center gap-1.5 rounded-[4px] px-1.5 font-mono text-[12px] font-semibold tracking-wide text-text-bright hover:bg-hover" title={`${profile.name} — home`}>
        <span aria-hidden className="grid size-5 place-items-center rounded-[5px] bg-blue text-[10px] text-white">S</span>
        SALIM<span className="text-blue">.</span>DEV
      </a>

      <span className="ide-btn hidden sm:inline-flex" title="Project">
        <FolderClosed size={13} className="text-blue" aria-hidden />
        MobilePortfolio
        <ChevronDown size={12} className="text-text-2" aria-hidden />
      </span>
      <span className="ide-btn hidden md:inline-flex" title="Branch">
        <GitBranch size={13} className="text-text-2" aria-hidden />
        main
      </span>

      <span className="mx-1 hidden h-4 w-px bg-border-strong md:block" aria-hidden />

      <span className="ide-btn hidden md:inline-flex" title="Run configuration">
        <Smartphone size={13} className="text-text-2" aria-hidden />
        Pixel 9 Pro
        <ChevronDown size={12} className="text-text-2" aria-hidden />
      </span>
      <button type="button" onClick={run} className="ide-btn text-green" title="Run (opens the build console)">
        <Play size={13} fill="currentColor" aria-hidden />
        <span className="hidden sm:inline">Run</span>
      </button>
      <span className={cn("ide-btn hidden cursor-default text-text-2 lg:inline-flex", runCount > 0 && "text-green")} aria-live="polite">
        <Check size={13} aria-hidden />
        {runCount > 0 ? `Build ${runCount} successful` : "Build successful"}
      </span>

      <span className="flex-1" />

      <button type="button" onClick={() => setPaletteOpen(true)} className="ide-btn" aria-label="Search everywhere (⌘K)" title="Search everywhere  ⌘K">
        <Search size={14} aria-hidden />
        <kbd className="hidden rounded-[3px] border border-border-strong px-1 font-mono text-[10px] text-text-2 md:inline">⌘K</kbd>
      </button>
      <button type="button" onClick={toggleRight} className={cn("ide-btn hidden lg:inline-flex", rightOpen && "text-text-bright")} aria-pressed={rightOpen} aria-label="Toggle tool window" title="Toggle device preview">
        <Settings2 size={14} aria-hidden />
      </button>
      <span className="ml-1 block size-6 overflow-hidden rounded-full border border-border-strong" title={profile.name}>
        <Image src={avatar} alt={profile.name} width={24} height={24} className="size-full object-cover grayscale" />
      </span>
    </header>
  );
}
