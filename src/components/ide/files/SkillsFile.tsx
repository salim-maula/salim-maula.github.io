"use client";

import type { SkillGroup } from "@/data/skills";
import { primaryStack, skillGroups } from "@/data/skills";
import { fileByKind } from "@/ide/files";
import { useIde } from "../IdeContext";
import { Blank, Doc, L, Lines, ListOf, Str, T } from "../code/Code";

export function SkillGroupFile({ group }: { group: SkillGroup }) {
  return (
    <Lines>
      <L><T.kw>package</T.kw> portfolio.skills</L>
      <Blank />
      <L><T.ann>@Module</T.ann>(<Str>{group.title}</Str>)</L>
      <L><T.kw>object</T.kw> <T.type>{group.file}</T.type> : <T.type>SkillModule</T.type> {"{"}</L>
      <Blank />
      <ListOf name="items" items={group.items} />
      <Blank />
      <L>{"}"}</L>
      <Blank />
      <Doc>
        <span>{group.items.length} entries in this module. Core tools are declared in build.gradle.kts; everything here is listed by the layer it belongs to, with no percentages attached.</span>
      </Doc>
    </Lines>
  );
}

export function GradleFile() {
  const { openFile } = useIde();
  const total = skillGroups.reduce((n, g) => n + g.items.length, 0);
  return (
    <Lines>
      <L><T.fn>plugins</T.fn> {"{"}</L>
      <L indent={1}><T.fn>id</T.fn>(<Str>mobile.portfolio</Str>)</L>
      <L>{"}"}</L>
      <Blank />
      <L><T.cmt>{"// Core mobile stack — what gets reached for first"}</T.cmt></L>
      <L><T.fn>dependencies</T.fn> {"{"}</L>
      {primaryStack.map((s) => (
        <L key={s} indent={1}><T.fn>implementation</T.fn>(<Str>{s}</Str>)</L>
      ))}
      <L>{"}"}</L>
      <Blank />
      <L><T.cmt>{`// ${skillGroups.length} modules, ${total} entries. Open a module:`}</T.cmt></L>
      <L><T.fn>modules</T.fn> {"{"}</L>
      {skillGroups.map((g) => {
        const f = fileByKind("skills", g.file);
        return (
          <L key={g.file} indent={1}>
            <T.fn>include</T.fn>(
            <button type="button" onClick={() => f && openFile(f.path)} className="text-green underline decoration-green/40 underline-offset-2 hover:decoration-green">
              &quot;:skills:{g.file}&quot;
            </button>
            ) <T.cmt>{`// ${g.title} · ${g.items.length}`}</T.cmt>
          </L>
        );
      })}
      <L>{"}"}</L>
    </Lines>
  );
}
