"use client";

import { profile, stats } from "@/data/profile";
import { fileByKind } from "@/ide/files";
import { useIde } from "../IdeContext";
import { Blank, Doc, L, Lines, T, Val } from "../code/Code";

const steps = ["architecture", "develop", "integrate", "ship", "monitor"];

export function WelcomeFile() {
  const { openFile, setPaletteOpen } = useIde();
  const about = fileByKind("about");
  const projects = fileByKind("project");

  return (
    <Lines>
      <Doc>
        <span className="font-medium text-text-bright">{profile.name}</span>
        {" "}
        <span>{profile.role}</span>
        <span>{profile.specialty.replace(/, | & /g, " • ")}</span>
        {" "}
        <span>{profile.location}</span>
      </Doc>
      <L><T.kw>class</T.kw> <T.type>Portfolio</T.type> {"{"}</L>
      <Blank />
      <L indent={1}><T.kw>fun</T.kw> <T.fn>build</T.fn>() {"{"}</L>
      {steps.map((s) => (
        <L key={s} indent={2}><T.fn>{s}</T.fn>()</L>
      ))}
      <L indent={1}>{"}"}</L>
      <Blank />
      <L>{"}"}</L>
      <Blank />
      <L><T.cmt>{"// Metrics, from profile.ts"}</T.cmt></L>
      {stats.map((s) => (
        <Val key={s.label} indent={0} name={s.label.replace(/[^a-zA-Z]+(.)?/g, (_, c: string) => (c ? c.toUpperCase() : "")).replace(/^./, (c) => c.toLowerCase())} value={s.value} comment={s.label} />
      ))}
      <Blank />
      <Doc title="Getting started">
        <span>{profile.positioning}</span>
        <span>
          Open a file from the project explorer on the left, or press{" "}
          <kbd className="rounded-[3px] border border-border-strong bg-surface px-1 py-px font-mono text-[11px] text-text-bright">⌘ K</kbd>{" "}
          to search. The device preview on the right follows whatever file is open.
        </span>
      </Doc>
      <L>
        <T.cmt>{"// → "}</T.cmt>
        <button type="button" className="text-fn hover:underline" onClick={() => about && openFile(about.path)}>openFile(&quot;About.kt&quot;)</button>
        <T.cmt>{"   // → "}</T.cmt>
        <button type="button" className="text-fn hover:underline" onClick={() => projects && openFile(projects.path)}>openFile(&quot;projects/&quot;)</button>
        <T.cmt>{"   // → "}</T.cmt>
        <button type="button" className="text-fn hover:underline" onClick={() => setPaletteOpen(true)}>commandPalette()</button>
      </L>
    </Lines>
  );
}
