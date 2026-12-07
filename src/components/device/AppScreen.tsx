import type { ScreenSpec } from "@/ide/preview";
import { cn } from "@/lib/cn";

/* ---------------------------------------------------------------------------
   Skeleton primitives. Neutral blocks plus one accent per screen; the only
   real text is a label from the data files. Nothing here is invented UI.
   --------------------------------------------------------------------------- */

const ACCENT = "var(--color-green)";

function Bar({ w = "100%", className }: { w?: string; className?: string }) {
  return <span className={cn("block h-1.5 rounded-sm bg-white/10", className)} style={{ width: w }} />;
}

function Chip({ children, active }: { children: string; active?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex h-5 items-center whitespace-nowrap rounded-[3px] border px-1.5 font-mono text-[9px] tracking-wide",
        active ? "border-green/60 bg-green/10 text-green" : "border-white/10 text-text",
      )}
    >
      {children}
    </span>
  );
}

function StatusBar({ pda }: { pda?: boolean }) {
  return (
    <div className={cn("flex items-center justify-between px-4", pda ? "pt-2" : "pt-3.5")}>
      <span className="flex gap-0.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="block size-1 rounded-full bg-white/25" />
        ))}
      </span>
      <span className="flex items-center gap-1">
        <span className="block h-1.5 w-3 rounded-[1px] bg-white/25" />
        <span className="block h-2 w-3.5 rounded-[2px] border border-white/30" />
      </span>
    </div>
  );
}

function AppBar({ title, app }: { title: string; app: string }) {
  return (
    <div className="mt-3 flex items-end justify-between px-4">
      <div className="min-w-0">
        <p className="truncate font-mono text-[8px] uppercase tracking-[0.18em] text-text-2">{app}</p>
        <p className="mt-0.5 truncate text-[15px] font-medium leading-none text-text-bright">{title}</p>
      </div>
      <span className="block size-5 shrink-0 rounded-full border border-white/10" />
    </div>
  );
}

const Label = ({ children }: { children: string }) => (
  <p className="font-mono text-[8px] uppercase tracking-[0.16em] text-text-2">{children}</p>
);

/* --------------------------------------------------------------------------- */

function Inbox({ items }: ScreenSpec) {
  const widths = ["62%", "48%", "70%", "40%", "56%", "66%"];
  return (
    <>
      <div className="mt-4 flex gap-1 overflow-hidden px-4">
        {items.map((c, i) => (
          <Chip key={c} active={i === 0}>{c}</Chip>
        ))}
      </div>
      <ul className="mt-4 divide-y divide-white/5 px-4">
        {widths.map((w, i) => (
          <li key={i} className="flex items-center gap-2.5 py-2.5">
            <span className="block size-6 shrink-0 rounded-full bg-white/10" />
            <span className="flex flex-1 flex-col gap-1.5">
              <Bar w={w} className="bg-white/20" />
              <Bar w="82%" />
            </span>
            {i === 0 ? <span className="block size-1.5 rounded-full" style={{ background: ACCENT }} /> : null}
          </li>
        ))}
      </ul>
    </>
  );
}

function Scanner({ items }: ScreenSpec) {
  const bars = [2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 1, 2, 1, 3, 1, 2, 2];
  return (
    <>
      <div className="relative mx-4 mt-4 aspect-[4/2.6] overflow-hidden rounded-[4px] border border-white/10 bg-black/40">
        {["left-1.5 top-1.5 border-l border-t", "right-1.5 top-1.5 border-r border-t", "left-1.5 bottom-1.5 border-l border-b", "right-1.5 bottom-1.5 border-r border-b"].map((c) => (
          <span key={c} className={cn("absolute size-3 border-green/80", c)} />
        ))}
        <div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 items-end justify-center gap-[2px] px-7">
          {bars.map((w, i) => (
            <span key={i} className="block h-8 bg-white/30" style={{ width: w }} />
          ))}
        </div>
        <span className="absolute inset-x-2 top-1/2 block h-px bg-green/80 shadow-[0_0_8px_var(--color-green)]" />
      </div>
      <ul className="mt-3 divide-y divide-white/5 px-4">
        {items.map((m, i) => (
          <li key={m} className="flex items-center justify-between py-[7px]">
            <span className={cn("font-mono text-[10px]", i === 0 ? "text-text-bright" : "text-text")}>{m}</span>
            <span className={cn("font-mono text-[10px]", i === 0 ? "text-green" : "text-text-3")}>{i === 0 ? "●" : "›"}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function Workflow({ items }: ScreenSpec) {
  return (
    <>
      <div className="relative mx-4 mt-5">
        <span className="absolute left-2 right-2 top-[5px] block h-px bg-white/15" />
        <ol className="relative flex justify-between">
          {items.map((s, i) => (
            <li key={s} className="flex flex-col items-center gap-1.5">
              <span className={cn("block size-[11px] rounded-full border", i < 1 ? "border-green bg-green" : i === 1 ? "border-green bg-[#0b0c0f]" : "border-white/20 bg-[#0b0c0f]")} />
              <span className={cn("font-mono text-[8px]", i <= 1 ? "text-text-bright" : "text-text-3")}>{s}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="mt-5 space-y-3 px-4">
        {["44%", "30%", "52%"].map((w, i) => (
          <div key={i} className="flex flex-col gap-1.5">
            <Bar w={w} className="h-1 bg-white/15" />
            <span className="block h-6 rounded-[3px] border border-white/10" />
          </div>
        ))}
      </div>
      <div className="mx-4 mt-3 rounded-[3px] border border-dashed border-white/20 p-2">
        <svg viewBox="0 0 120 32" className="h-8 w-full" aria-hidden>
          <path d="M6 22 C 18 4, 26 30, 38 16 S 58 6, 66 20 S 88 30, 96 12 S 108 10, 114 18" fill="none" stroke={ACCENT} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
        <Label>Signature</Label>
      </div>
    </>
  );
}

function Clock({ items }: ScreenSpec) {
  return (
    <>
      <div className="mt-5 flex justify-center">
        <div className="relative grid size-24 place-items-center rounded-full border-[5px] border-white/10">
          <span className="absolute inset-[-5px] rounded-full border-[5px] border-green [clip-path:polygon(50%_0,100%_0,100%_60%,50%_50%)]" />
          <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-text-bright">Clock in</span>
        </div>
      </div>
      <div className="relative mx-4 mt-5 aspect-[4/2.3] overflow-hidden rounded-[4px] border border-white/10 bg-black/40">
        <span className="absolute inset-0 opacity-50" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)", backgroundSize: "18px 18px" }} />
        <span className="absolute left-[38%] top-[42%] block size-2.5 rounded-full ring-4 ring-green/20" style={{ background: ACCENT }} />
      </div>
      <div className="mt-4 flex flex-wrap gap-1 px-4">
        {items.map((c, i) => (
          <Chip key={c} active={i === 1}>{c}</Chip>
        ))}
      </div>
    </>
  );
}

function Reader({ items }: ScreenSpec) {
  const lines = ["100%", "94%", "98%", "88%", "96%", "72%", "100%", "90%", "60%"];
  return (
    <>
      <div className="mt-4 flex gap-1 px-4">
        {items.map((m, i) => (
          <Chip key={m} active={i === 0}>{m}</Chip>
        ))}
      </div>
      <div className="mx-4 mt-4 rounded-[3px] border border-white/10 p-3">
        <div className="flex flex-col items-end gap-2">
          {lines.map((w, i) => (
            <Bar key={i} w={w} className={cn("h-[5px]", i === 5 && "bg-green/40")} />
          ))}
        </div>
        <p className="mt-3 text-center font-mono text-[8px] tracking-[0.16em] text-text-3">— · —</p>
      </div>
      <div className="mx-4 mt-3 flex items-center gap-2.5">
        <span className="grid size-6 place-items-center rounded-full" style={{ background: ACCENT }}>
          <span className="ml-px block size-0 border-y-[4px] border-l-[6px] border-y-transparent border-l-black" />
        </span>
        <span className="relative block h-px flex-1 bg-white/15">
          <span className="absolute left-0 top-0 h-px w-2/5" style={{ background: ACCENT }} />
        </span>
      </div>
    </>
  );
}

function Feed({ items }: ScreenSpec) {
  return (
    <>
      <div className="mt-4 flex gap-1 px-4">
        {items.map((m, i) => (
          <Chip key={m} active={i === 0}>{m}</Chip>
        ))}
      </div>
      <div className="relative mx-4 mt-5 aspect-[3/3.4]">
        <span className="absolute inset-x-3 top-0 block h-[92%] rounded-[8px] border border-white/10 bg-white/[0.03]" />
        <div className="absolute inset-x-0 top-3 flex h-[92%] flex-col overflow-hidden rounded-[8px] border border-white/15 bg-[#15171b]">
          <span className="block flex-1 bg-white/5" />
          <div className="space-y-1.5 p-3">
            <Bar w="58%" className="bg-white/25" />
            <Bar w="40%" />
          </div>
        </div>
      </div>
      <div className="mt-4 flex justify-center gap-5">
        <span className="block size-8 rounded-full border border-white/15" />
        <span className="block size-8 rounded-full border border-green bg-green/10" />
      </div>
    </>
  );
}

function Dashboard({ items }: ScreenSpec) {
  const bars = [42, 68, 30, 84, 56, 72, 46];
  const heat = [1, 2, 0, 3, 1, 2, 4, 0, 1, 3, 2, 1, 0, 2, 4, 1, 3, 0, 2, 1, 2, 3, 1, 0, 2, 4, 1, 2];
  return (
    <>
      <div className="mt-4 px-4">
        <Label>{items[0]}</Label>
        <Bar w="54%" className="mt-2 h-3 bg-white/20" />
      </div>
      <div className="mx-4 mt-4 flex h-16 items-end gap-1.5 border-b border-white/10">
        {bars.map((h, i) => (
          <span key={i} className={cn("block flex-1 rounded-t-[2px]", i !== 3 && "bg-white/15")} style={{ height: `${h}%`, background: i === 3 ? ACCENT : undefined }} />
        ))}
      </div>
      <div className="mt-1.5 px-4"><Label>{items[2]}</Label></div>
      <div className="mx-4 mt-3 grid grid-cols-7 gap-[3px]">
        {heat.map((v, i) => (
          <span key={i} className="block aspect-square rounded-[2px]" style={{ background: ACCENT, opacity: 0.08 + v * 0.18 }} />
        ))}
      </div>
      <div className="mt-1.5 px-4"><Label>{`${items[1]}${items[3] ? ` · ${items[3]}` : ""}`}</Label></div>
    </>
  );
}

/* ---- Portfolio screens (non-project files) ---------------------------------- */

function Splash({ items, title, subtitle, meta }: ScreenSpec) {
  return (
    <>
      <div className="mt-8 px-5">
        <span className="block size-10 rounded-[10px] border border-white/15 bg-white/5" />
        <p className="mt-4 text-[15px] font-medium leading-tight text-text-bright">{title}</p>
        <p className="mt-1 text-[10px] text-text-2">{subtitle}</p>
      </div>
      <ol className="mx-5 mt-5 border-t border-white/10">
        {items.map((s, i) => (
          <li key={s} className="flex items-center justify-between border-b border-white/5 py-[7px] font-mono text-[10px]">
            <span className={i === 3 ? "text-green" : "text-text"}>{s}</span>
            <span className="text-text-3">{i < 4 ? "✓" : "…"}</span>
          </li>
        ))}
      </ol>
      <div className="mx-5 mt-4 grid grid-cols-2 gap-1.5">
        {(meta ?? []).slice(0, 4).map((m) => (
          <span key={m} className="rounded-[4px] border border-white/10 px-2 py-1.5 font-mono text-[8px] leading-snug text-text-2">{m}</span>
        ))}
      </div>
    </>
  );
}

function Profile({ items, title, subtitle, meta }: ScreenSpec) {
  return (
    <>
      <div className="mt-5 flex items-center gap-3 px-4">
        <span className="block size-12 shrink-0 rounded-full border border-white/15 bg-white/10" />
        <div className="min-w-0">
          <p className="truncate text-[13px] font-medium text-text-bright">{title}</p>
          <p className="truncate text-[9px] text-text-2">{subtitle}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-1 px-4">
        {items.map((c, i) => (
          <Chip key={c} active={i === 0}>{c}</Chip>
        ))}
      </div>
      <ul className="mx-4 mt-4 border-t border-white/10">
        {(meta ?? []).map((m) => (
          <li key={m} className="border-b border-white/5 py-2 font-mono text-[9px] text-text">{m}</li>
        ))}
      </ul>
      <div className="mx-4 mt-4 flex gap-1.5">
        <span className="block h-7 flex-1 rounded-full" style={{ background: ACCENT }} />
        <span className="block h-7 flex-1 rounded-full border border-white/15" />
      </div>
    </>
  );
}

function Card({ items, title, subtitle, meta }: ScreenSpec) {
  return (
    <>
      <div className="mx-4 mt-4 rounded-[6px] border border-white/10 bg-white/[0.03] p-3">
        <p className="text-[12px] font-medium leading-tight text-text-bright">{title}</p>
        <p className="mt-1 font-mono text-[9px] text-green">{subtitle}</p>
        <ul className="mt-2 space-y-0.5">
          {(meta ?? []).map((m) => (
            <li key={m} className="font-mono text-[8px] text-text-2">{m}</li>
          ))}
        </ul>
      </div>
      <div className="mx-4 mt-3"><Label>Stack</Label></div>
      <div className="mt-1.5 flex flex-wrap gap-1 px-4">
        {items.map((c) => (
          <Chip key={c}>{c}</Chip>
        ))}
      </div>
      <div className="mx-4 mt-4 space-y-2">
        {["92%", "76%", "84%"].map((w, i) => (
          <Bar key={i} w={w} />
        ))}
      </div>
    </>
  );
}

function Stack({ items }: ScreenSpec) {
  return (
    <ul className="mx-4 mt-4 border-t border-white/10">
      {items.map((m, i) => (
        <li key={m} className="flex items-center gap-2.5 border-b border-white/5 py-[7px]">
          <span className={cn("block size-1.5 rounded-full", i === 0 ? "" : "bg-white/20")} style={i === 0 ? { background: ACCENT } : undefined} />
          <span className="font-mono text-[10px] text-text">{m}</span>
          <span className="ml-auto font-mono text-[8px] text-text-3">v•</span>
        </li>
      ))}
    </ul>
  );
}

function Contact({ items, title, subtitle }: ScreenSpec) {
  return (
    <>
      <div className="mx-4 mt-5">
        <p className="text-[13px] font-medium leading-tight text-text-bright">Have a mobile product to build?</p>
        <p className="mt-1 text-[9px] text-text-2">{subtitle}</p>
      </div>
      <ul className="mx-4 mt-4 border-t border-white/10">
        {items.map((m, i) => (
          <li key={m} className="flex items-center justify-between border-b border-white/5 py-[9px]">
            <span className="font-mono text-[10px] text-text">{m}</span>
            <span className={cn("font-mono text-[10px]", i === 0 ? "text-green" : "text-text-3")}>↗</span>
          </li>
        ))}
      </ul>
      <p className="mx-4 mt-3 truncate font-mono text-[8px] text-text-3">{title}</p>
      <div className="mx-4 mt-4 grid h-8 place-items-center rounded-full" style={{ background: ACCENT }}>
        <span className="font-mono text-[9px] font-medium text-black">Start a conversation</span>
      </div>
    </>
  );
}

function Web({ items, title, subtitle, meta }: ScreenSpec) {
  return (
    <>
      <div className="mx-4 mt-4 overflow-hidden rounded-[5px] border border-white/10">
        <div className="flex items-center gap-1 border-b border-white/10 bg-white/[0.04] px-2 py-1.5">
          {[0, 1, 2].map((i) => <span key={i} className="block size-1.5 rounded-full bg-white/20" />)}
          <span className="ml-2 block h-2 flex-1 rounded-sm bg-white/10" />
        </div>
        <div className="space-y-2 p-3">
          <p className="text-[11px] font-medium text-text-bright">{title}</p>
          <p className="text-[8px] text-text-2">{subtitle}</p>
          <Bar w="90%" /><Bar w="70%" /><Bar w="80%" />
        </div>
      </div>
      <div className="mt-3 flex flex-wrap gap-1 px-4">
        {items.map((c) => <Chip key={c}>{c}</Chip>)}
        {(meta ?? []).map((c) => <Chip key={c}>{c}</Chip>)}
      </div>
    </>
  );
}

const LAYOUTS: Record<ScreenSpec["layout"], (s: ScreenSpec) => React.ReactNode> = {
  inbox: Inbox,
  scanner: Scanner,
  workflow: Workflow,
  clock: Clock,
  reader: Reader,
  feed: Feed,
  dashboard: Dashboard,
  splash: Splash,
  profile: Profile,
  card: Card,
  stack: Stack,
  contact: Contact,
  web: Web,
};

export function AppScreen({ spec }: { spec: ScreenSpec }) {
  const Layout = LAYOUTS[spec.layout];
  return (
    <div className="absolute inset-0 flex flex-col">
      <StatusBar pda={spec.device === "pda"} />
      <AppBar title={spec.screen} app={spec.app} />
      <Layout {...spec} />
    </div>
  );
}
