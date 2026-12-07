import type { IdeFile } from "@/ide/files";
import { cn } from "@/lib/cn";

const glyph: Record<IdeFile["ext"], { text: string; className: string }> = {
  kt: { text: "K", className: "bg-purple/20 text-purple" },
  kts: { text: "G", className: "bg-blue/20 text-blue" },
  md: { text: "M", className: "bg-text-2/20 text-text" },
  vue: { text: "V", className: "bg-green/20 text-green" },
};

/** Small language badge used by the explorer, tabs, and palette. */
export function FileIcon({ ext, className }: { ext: IdeFile["ext"]; className?: string }) {
  const g = glyph[ext];
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-4 shrink-0 place-items-center rounded-[3px] font-mono text-[9px] font-semibold leading-none",
        g.className,
        className,
      )}
    >
      {g.text}
    </span>
  );
}
