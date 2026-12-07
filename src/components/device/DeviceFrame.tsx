import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type DeviceFrameProps = {
  variant?: "phone" | "pda";
  className?: string;
  /** Accessible name for the whole frame; the abstract screen inside is hidden from AT. */
  label: string;
  children: ReactNode;
};

/** Flat device shell: a tall phone with a camera pill, or a squarer rugged PDA with a keypad. */
export function DeviceFrame({ variant = "phone", className, label, children }: DeviceFrameProps) {
  const pda = variant === "pda";
  return (
    <div role="img" aria-label={label} className={cn("relative select-none", className)}>
      <div
        className={cn(
          "relative w-full border border-border-strong bg-[#101114] shadow-[0_24px_60px_-28px_rgba(0,0,0,0.9)]",
          pda ? "rounded-[1rem] p-2 pb-3" : "rounded-[2.2rem] p-[7px]",
        )}
      >
        {pda ? (
          <div aria-hidden className="mx-auto mb-2 flex h-3 items-center justify-center">
            <span className="block h-1.5 w-14 rounded-full bg-[#1c1e22]" />
          </div>
        ) : null}
        <div
          aria-hidden
          className={cn(
            "relative overflow-hidden bg-[#0b0c0f]",
            pda ? "aspect-[3/4.4] rounded-[0.55rem]" : "aspect-[9/19] rounded-[1.85rem]",
          )}
        >
          {!pda ? (
            <span className="absolute left-1/2 top-2.5 z-10 block h-[18px] w-[72px] -translate-x-1/2 rounded-full bg-[#1a1c20]" />
          ) : null}
          {children}
        </div>
        {pda ? (
          <div aria-hidden className="mt-2.5 grid grid-cols-6 gap-1 px-1">
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className={cn("block h-2.5 rounded-[3px] bg-[#1c1e22]", i === 9 && "bg-green/70")} />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
