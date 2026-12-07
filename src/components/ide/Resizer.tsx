"use client";

import { useRef, type PointerEvent } from "react";
import { cn } from "@/lib/cn";

/** Drag handle between panes. Calls onDelta with the pointer movement in px. */
export function Resizer({ axis, onDelta, className }: { axis: "x" | "y"; onDelta: (delta: number) => void; className?: string }) {
  const last = useRef<number | null>(null);

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    last.current = axis === "x" ? e.clientX : e.clientY;
    document.body.style.cursor = axis === "x" ? "col-resize" : "row-resize";
    document.body.style.userSelect = "none";
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (last.current === null) return;
    const now = axis === "x" ? e.clientX : e.clientY;
    onDelta(now - last.current);
    last.current = now;
  };
  const end = () => {
    last.current = null;
    document.body.style.cursor = "";
    document.body.style.userSelect = "";
  };

  return (
    <div
      role="separator"
      aria-orientation={axis === "x" ? "vertical" : "horizontal"}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={end}
      onPointerCancel={end}
      className={cn(
        "relative shrink-0 bg-border transition-colors hover:bg-blue/60",
        axis === "x" ? "w-px cursor-col-resize" : "h-px cursor-row-resize",
        className,
      )}
    >
      <span className={cn("absolute", axis === "x" ? "-left-1 -right-1 inset-y-0" : "-top-1 -bottom-1 inset-x-0")} />
    </div>
  );
}
