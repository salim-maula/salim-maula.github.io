"use client";

import { FolderTree, Search, Smartphone, SquareTerminal } from "lucide-react";
import { cn } from "@/lib/cn";
import { useIde } from "./IdeContext";

/** Phone/tablet toolbar: opens the explorer, preview and terminal as slide-overs. */
export function MobileNav() {
  const { mobilePanel, setMobilePanel, setPaletteOpen } = useIde();
  const items = [
    { id: "explorer" as const, label: "Files", Icon: FolderTree },
    { id: "preview" as const, label: "Preview", Icon: Smartphone },
    { id: "terminal" as const, label: "Terminal", Icon: SquareTerminal },
  ];
  return (
    <nav className="flex h-12 shrink-0 items-stretch border-t border-border bg-toolbar lg:hidden" aria-label="Tool windows">
      {items.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => setMobilePanel(mobilePanel === id ? null : id)}
          aria-pressed={mobilePanel === id}
          className={cn("flex flex-1 flex-col items-center justify-center gap-0.5 text-[10px]", mobilePanel === id ? "text-blue" : "text-text-2")}
        >
          <Icon size={17} aria-hidden />
          {label}
        </button>
      ))}
      <button type="button" onClick={() => setPaletteOpen(true)} className="flex flex-1 flex-col items-center justify-center gap-0.5 text-[10px] text-text-2" aria-label="Search everywhere">
        <Search size={17} aria-hidden />
        Search
      </button>
    </nav>
  );
}
