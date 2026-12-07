"use client";

import type { Project } from "@/data/work";
import type { IdeFile } from "@/ide/files";
import { Blank, Doc, DocItem, L, Lines, Link, ListOf, Region, Str, T, Val } from "../code/Code";

const className = (p: Project) => p.file.replace(/\.[a-z]+$/, "");

export function ProjectFile({ project, file }: { project: Project; file: IdeFile }) {
  if (file.ext === "md") return <MarkdownProject project={project} />;
  return (
    <Lines>
      {file.ext === "vue" ? (
        <L><T.punct>&lt;</T.punct><T.kw>script</T.kw> <T.prop>setup</T.prop> <T.prop>lang</T.prop>=<Str>ts</Str><T.punct>&gt;</T.punct></L>
      ) : (
        <L><T.kw>package</T.kw> portfolio.projects</L>
      )}
      <Blank />
      {file.ext === "kt" ? (
        <L>
          <T.ann>{project.featured ? "@ProductionApp" : "@Shipped"}</T.ann>(platforms = [
          {project.platforms.map((p, i) => (
            <span key={p}><Str>{p}</Str>{i < project.platforms.length - 1 ? ", " : ""}</span>
          ))}
          ])
        </L>
      ) : null}
      <L>
        {file.ext === "vue" ? <><T.kw>const</T.kw> <T.prop>project</T.prop> = {"{"}</> : <><T.kw>class</T.kw> <T.type>{className(project)}</T.type> {"{"}</>}
      </L>
      <Blank />
      <Val name="name" value={project.name} />
      <Val name="type" value={project.kind} />
      <Val name="context" value={project.context} />
      {project.year ? <Val name="period" value={project.year} /> : null}
      <Blank />
      <ListOf name="platforms" items={project.platforms} />
      <ListOf name="stack" items={project.stack} />
      <Blank />
      {project.links.length > 0 ? (
        <>
          <L indent={1}><T.kw>val</T.kw> <T.prop>links</T.prop> = <T.fn>mapOf</T.fn>(</L>
          {project.links.map((l, i) => (
            <L key={l.href} indent={2}>
              <Str>{l.label}</Str> <T.kw>to</T.kw> <Link href={l.href}>{l.href.replace(/^https?:\/\//, "")}</Link>
              {i < project.links.length - 1 ? "," : ""}
            </L>
          ))}
          <L indent={1}>)</L>
        </>
      ) : (
        <Val name="distribution" value="Internal product" comment="no public listing" />
      )}
      <L>{"}"}</L>
      {file.ext === "vue" ? <L><T.punct>&lt;/</T.punct><T.kw>script</T.kw><T.punct>&gt;</T.punct></L> : null}
      <Blank />
      <Region title="Overview">
        <Doc>
          <span>{project.summary}</span>
        </Doc>
      </Region>
      <Blank />
      <Region title="Engineering approach">
        {project.highlights.map((h, i) => (
          <DocItem key={h} index={i + 1} indent={1}>{h}</DocItem>
        ))}
      </Region>
      <Blank />
      <Region title="Technology">
        <L indent={1}><T.fn>dependencies</T.fn> {"{"}</L>
        {project.stack.map((s) => (
          <L key={s} indent={2}><T.fn>implementation</T.fn>(<Str>{s}</Str>)</L>
        ))}
        <L indent={1}>{"}"}</L>
      </Region>
      <Blank />
      <Region title="Distribution">
        <Doc>
          <span>
            {project.platforms.join(" · ")}
            {project.links.length > 0 ? (
              <>
                {" — "}
                {project.links.map((l, i) => (
                  <span key={l.href}>
                    <a href={l.href} target="_blank" rel="noreferrer noopener" className="text-fn hover:underline">{l.label}</a>
                    {i < project.links.length - 1 ? ", " : ""}
                  </span>
                ))}
              </>
            ) : " — internal product, no public listing."}
          </span>
        </Doc>
      </Region>
    </Lines>
  );
}

function MarkdownProject({ project }: { project: Project }) {
  return (
    <Lines>
      <L><T.md># {project.name}</T.md></L>
      <Blank />
      <L><span className="doc-prose">{project.summary}</span></L>
      <Blank />
      <L><T.md>## Context</T.md></L>
      <L><span className="doc-prose">{project.context} · {project.kind} · {project.platforms.join(", ")}</span></L>
      <Blank />
      <L><T.md>## Sites</T.md></L>
      {project.highlights.map((h) => (
        <L key={h}><T.md>- </T.md><a href={`https://${h}`} target="_blank" rel="noreferrer noopener" className="text-fn hover:underline">{h}</a></L>
      ))}
      <Blank />
      <L><T.md>## Stack</T.md></L>
      {project.stack.map((s) => (
        <L key={s}><T.md>- </T.md><span className="doc-prose">{s}</span></L>
      ))}
    </Lines>
  );
}
