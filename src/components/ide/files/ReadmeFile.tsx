"use client";

import { profile, stats } from "@/data/profile";
import { allFiles, PROJECT_NAME } from "@/ide/files";
import { useIde } from "../IdeContext";
import { Blank, L, Lines, T } from "../code/Code";

const guide: { kind: string; text: string }[] = [
  { kind: "about", text: "who I am and how I approach engineering" },
  { kind: "experience", text: "one file per role, newest first" },
  { kind: "project", text: "one file per shipped product" },
  { kind: "gradle", text: "core stack as dependencies, plus one module per skill group" },
  { kind: "contact", text: "email, LinkedIn, phone" },
];

export function ReadmeFile() {
  const { openFile } = useIde();
  return (
    <Lines>
      <L><T.md># {PROJECT_NAME}</T.md></L>
      <Blank />
      <L><span className="doc-prose"><span className="font-medium text-text-bright">{profile.name}</span> — {profile.role}, {profile.specialty}. {profile.location}.</span></L>
      <Blank />
      <L><span className="doc-prose">{profile.positioning}</span></L>
      <Blank />
      <L><T.md>## Metrics</T.md></L>
      {stats.map((s) => (
        <L key={s.label}><T.md>- </T.md><span className="doc-prose"><span className="text-text-bright">{s.value}</span> {s.label}</span></L>
      ))}
      <Blank />
      <L><T.md>## Project structure</T.md></L>
      {guide.map((g) => {
        const f = allFiles.find((x) => x.kind === g.kind);
        if (!f) return null;
        const dir = f.path.replace(`${PROJECT_NAME}/`, "").replace(/\/[^/]+$/, "/");
        return (
          <L key={g.kind}>
            <T.md>- </T.md>
            <button type="button" onClick={() => openFile(f.path)} className="font-mono text-fn hover:underline">{g.kind === "project" || g.kind === "experience" || g.kind === "gradle" ? dir : f.path.replace(`${PROJECT_NAME}/`, "")}</button>
            <span className="doc-prose"> — {g.text}</span>
          </L>
        );
      })}
      <Blank />
      <L><T.md>## Built with</T.md></L>
      <L><span className="doc-prose">Next.js 15 · React 19 · TypeScript · Tailwind CSS v4 · Framer Motion. Statically exported to GitHub Pages. Every word on screen comes from <span className="font-mono text-text-bright">src/data/*</span>; device screens are abstract layouts built from real product labels, not screenshots.</span></L>
    </Lines>
  );
}
