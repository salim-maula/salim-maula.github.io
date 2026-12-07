"use client";

import { ChevronDown, ChevronRight, FolderClosed, FolderOpen, X } from "lucide-react";
import { fileTree, type IdeNode } from "@/ide/files";
import { cn } from "@/lib/cn";
import { FileIcon } from "./FileIcon";
import { useIde } from "./IdeContext";

function Node({ node, depth }: { node: IdeNode; depth: number }) {
  const { openFolders, toggleFolder, openFile, active } = useIde();
  const pad = { paddingLeft: `${8 + depth * 14}px` };

  if (node.type === "folder") {
    const open = openFolders.has(node.path);
    const Chevron = open ? ChevronDown : ChevronRight;
    const Folder = open ? FolderOpen : FolderClosed;
    return (
      <li role="treeitem" aria-expanded={open} aria-selected={false}>
        <button
          type="button"
          onClick={() => toggleFolder(node.path)}
          className="flex h-[26px] w-full items-center gap-1 pr-2 text-left text-[13px] text-text hover:bg-hover"
          style={pad}
        >
          <Chevron size={13} className="shrink-0 text-text-2" aria-hidden />
          <Folder size={14} className={cn("shrink-0", depth === 0 ? "text-text-2" : "text-blue/80")} aria-hidden />
          <span className="truncate">{node.name}</span>
          {depth === 0 ? <span className="ml-1 truncate font-mono text-[10px] text-text-3">~/{node.name}</span> : null}
        </button>
        {open ? (
          <ul role="group">
            {node.children.map((c) => (
              <Node key={c.path} node={c} depth={depth + 1} />
            ))}
          </ul>
        ) : null}
      </li>
    );
  }

  const isActive = active === node.path;
  return (
    <li role="treeitem" aria-selected={isActive}>
      <button
        type="button"
        onClick={() => openFile(node.path)}
        aria-current={isActive ? "true" : undefined}
        className={cn(
          "flex h-[26px] w-full items-center gap-1.5 pr-2 text-left text-[13px]",
          isActive ? "bg-selected text-text-bright" : "text-text hover:bg-hover",
        )}
        style={{ paddingLeft: `${8 + depth * 14 + 17}px` }}
      >
        <FileIcon ext={node.ext} />
        <span className="truncate">{node.name}</span>
      </button>
    </li>
  );
}

export function ProjectExplorer() {
  const { setMobilePanel } = useIde();
  return (
    <>
      <div className="panel-title">
        <span className="flex items-center gap-1.5">
          Project
          <ChevronDown size={12} className="text-text-2" aria-hidden />
        </span>
        <button type="button" onClick={() => setMobilePanel(null)} className="ide-btn -mr-1 h-6 px-1 lg:hidden" aria-label="Close project panel">
          <X size={14} aria-hidden />
        </button>
      </div>
      <nav className="min-h-0 flex-1 overflow-auto py-1" aria-label="Project files">
        <ul role="tree">
          <Node node={fileTree} depth={0} />
        </ul>
      </nav>
    </>
  );
}
