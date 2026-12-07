"use client";

import { useState, type CSSProperties, type MouseEvent, type ReactNode } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { useIde } from "../IdeContext";

/* ---------------------------------------------------------------------------
   Editor primitives. `Lines` is the numbered gutter; `L` is one line; `T.*`
   are syntax tokens; `Doc` renders a KDoc block whose body is readable prose;
   `Region` is a foldable `// region` block.
   --------------------------------------------------------------------------- */

export function Lines({ children, className }: { children: ReactNode; className?: string }) {
  const { setCursor } = useIde();

  const onClick = (e: MouseEvent<HTMLDivElement>) => {
    const target = (e.target as HTMLElement).closest<HTMLElement>(".code-line");
    if (!target) return;
    const all = Array.from(e.currentTarget.querySelectorAll<HTMLElement>(".code-line"));
    all.forEach((el) => el.removeAttribute("data-active"));
    target.setAttribute("data-active", "true");
    const sel = window.getSelection();
    const col = sel && sel.anchorNode && target.contains(sel.anchorNode) ? sel.anchorOffset + 1 : 1;
    setCursor({ line: all.indexOf(target) + 1, col });
  };

  return (
    <div className={cn("code-lines pb-16 pt-3", className)} onClick={onClick}>
      {children}
    </div>
  );
}

export function L({ children, indent = 0, className }: { children?: ReactNode; indent?: number; className?: string }) {
  return (
    <div className={cn("code-line", className)}>
      <span className="min-w-0 whitespace-pre-wrap break-words pr-6" style={{ paddingLeft: `${indent * 1.5}rem` } as CSSProperties}>
        {children ?? " "}
      </span>
    </div>
  );
}

export const Blank = () => <L> </L>;

type TokenProps = { children: ReactNode; className?: string };
const tok = (color: string) =>
  function Token({ children, className }: TokenProps) {
    return <span className={cn(color, className)}>{children}</span>;
  };

export const T = {
  kw: tok("text-kw"),
  str: tok("text-green"),
  ann: tok("text-ann"),
  cmt: tok("text-cmt italic"),
  num: tok("text-num"),
  fn: tok("text-fn"),
  type: tok("text-text-bright"),
  prop: tok("text-purple"),
  punct: tok("text-text"),
  md: tok("text-orange"),
};

/** `val name = "value"` on one line. */
export function Val({ name, value, indent = 1, comment }: { name: string; value: ReactNode; indent?: number; comment?: string }) {
  return (
    <L indent={indent}>
      <T.kw>val</T.kw> <T.prop>{name}</T.prop> = {typeof value === "string" ? <Str>{value}</Str> : value}
      {comment ? <T.cmt>{"  // " + comment}</T.cmt> : null}
    </L>
  );
}

export const Str = ({ children }: { children: string }) => <T.str>&quot;{children}&quot;</T.str>;

/** `val name = listOf(` … `)` across lines. */
export function ListOf({ name, items, indent = 1, kw = "val" }: { name: string; items: string[]; indent?: number; kw?: string }) {
  return (
    <>
      <L indent={indent}>
        <T.kw>{kw}</T.kw> <T.prop>{name}</T.prop> = <T.fn>listOf</T.fn>(
      </L>
      {items.map((item, i) => (
        <L key={item} indent={indent + 1}>
          <Str>{item}</Str>
          {i < items.length - 1 ? "," : ""}
        </L>
      ))}
      <L indent={indent}>)</L>
    </>
  );
}

/** KDoc block (opening and closing comment markers) with readable prose lines between. */
export function Doc({ title, children, indent = 0 }: { title?: string; children: ReactNode; indent?: number }) {
  const body = Array.isArray(children) ? children : [children];
  return (
    <>
      <L indent={indent}><T.cmt>{"/**"}</T.cmt></L>
      {title ? (
        <L indent={indent}>
          <T.cmt>{" * "}</T.cmt>
          <span className="doc-prose font-medium text-text-bright">{title}</span>
        </L>
      ) : null}
      {body.filter(Boolean).map((para, i) => (
        <L key={i} indent={indent}>
          <T.cmt>{" * "}</T.cmt>
          <span className="doc-prose inline-block align-top">{para}</span>
        </L>
      ))}
      <L indent={indent}><T.cmt>{" */"}</T.cmt></L>
    </>
  );
}

/** Foldable `// region Title` … `// endregion`. */
export function Region({ title, children, defaultOpen = true, indent = 0 }: { title: string; children: ReactNode; defaultOpen?: boolean; indent?: number }) {
  const [open, setOpen] = useState(defaultOpen);
  const Icon = open ? ChevronDown : ChevronRight;
  return (
    <>
      <div className="code-line group/region">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            setOpen((v) => !v);
          }}
          aria-expanded={open}
          className="flex min-w-0 items-center gap-1 text-left"
          style={{ paddingLeft: `${indent * 1.5}rem` }}
        >
          <Icon size={12} className="-ml-4 shrink-0 text-text-3 group-hover/region:text-text-bright" aria-hidden />
          <T.cmt>{"// region "}</T.cmt>
          <span className="text-cmt group-hover/region:text-text-bright">{title}</span>
          {!open ? <span className="ml-2 rounded-[3px] border border-border-strong px-1 text-[10px] text-text-3">…</span> : null}
        </button>
      </div>
      {open ? (
        <>
          {children}
          <L indent={indent}><T.cmt>{"// endregion"}</T.cmt></L>
        </>
      ) : null}
    </>
  );
}

/** A link rendered as a string literal that is actually clickable. */
export function Link({ href, children, external = true, onClick }: { href?: string; children: string; external?: boolean; onClick?: () => void }) {
  const cls = "text-green underline decoration-green/40 underline-offset-2 hover:decoration-green";
  if (onClick) {
    return (
      <button type="button" onClick={(e) => { e.stopPropagation(); onClick(); }} className={cls}>
        &quot;{children}&quot;
      </button>
    );
  }
  return (
    <a href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer noopener" : undefined} className={cls}>
      &quot;{children}&quot;
      {external ? <span className="sr-only"> (opens in a new tab)</span> : null}
    </a>
  );
}

/** Numbered readable item inside a region, e.g. a contribution or highlight. */
export function DocItem({ index, children, indent = 0 }: { index: number; children: ReactNode; indent?: number }) {
  return (
    <L indent={indent}>
      <T.ann>@Item</T.ann>(<T.num>{index}</T.num>){" "}
      <span className="doc-prose inline-block align-top">{children}</span>
    </L>
  );
}
