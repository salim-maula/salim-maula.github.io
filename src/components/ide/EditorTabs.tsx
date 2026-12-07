"use client";

import { Pin, X } from "lucide-react";
import { findFile } from "@/ide/files";
import { cn } from "@/lib/cn";
import { FileIcon } from "./FileIcon";
import { useIde } from "./IdeContext";

export function EditorTabs() {
  const { tabs, active, setActive, closeTab } = useIde();

  return (
    <div className="flex h-9 shrink-0 items-stretch overflow-x-auto border-b border-border bg-toolbar [scrollbar-width:none]" role="tablist" aria-label="Open files">
      {tabs.map((path) => {
        const file = findFile(path);
        if (!file) return null;
        const isActive = path === active;
        return (
          <div
            key={path}
            role="tab"
            aria-selected={isActive}
            tabIndex={isActive ? 0 : -1}
            onClick={() => setActive(path)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setActive(path);
            }}
            className={cn(
              "group relative flex shrink-0 cursor-pointer items-center gap-1.5 border-r border-border pl-3 pr-1.5 text-[12.5px]",
              isActive ? "bg-editor text-text-bright" : "text-text hover:bg-hover",
            )}
          >
            {isActive ? <span aria-hidden className="absolute inset-x-0 top-0 h-[2px] bg-blue" /> : null}
            <FileIcon ext={file.ext} />
            <span className="whitespace-nowrap">{file.name}</span>
            {file.pinned ? (
              <span className="grid size-5 place-items-center text-text-3" title="Pinned">
                <Pin size={11} aria-hidden />
              </span>
            ) : (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  closeTab(path);
                }}
                aria-label={`Close ${file.name}`}
                className="grid size-5 place-items-center rounded-[3px] text-text-3 opacity-60 hover:bg-border-strong hover:text-text-bright group-hover:opacity-100"
              >
                <X size={12} aria-hidden />
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
