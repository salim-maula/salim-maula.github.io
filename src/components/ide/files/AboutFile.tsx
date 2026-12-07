"use client";

import { principles, profile } from "@/data/profile";
import { certifications, education, languages } from "@/data/skills";
import { Blank, Doc, DocItem, L, Lines, ListOf, Region, T, Val } from "../code/Code";

export function AboutFile() {
  return (
    <Lines>
      <L><T.kw>package</T.kw> portfolio.profile</L>
      <Blank />
      <L><T.ann>@Developer</T.ann></L>
      <L><T.kw>class</T.kw> <T.type>SalimMaula</T.type> {"{"}</L>
      <Blank />
      <Val name="role" value={profile.role} />
      <Val name="location" value={profile.location} />
      <Val name="experience" value="4+ years" />
      <Val name="specialty" value={profile.specialty} />
      <Val name="availability" value={profile.availability} />
      <Blank />
      <ListOf name="focus" items={["Flutter", "Android", "iOS", "Architecture", "Production delivery"]} />
      <Blank />
      <L>{"}"}</L>
      <Blank />
      <Doc title="About me">
        <span>{profile.aboutNarrative}</span>
        <span>{profile.summary}</span>
        <span>{profile.summaryExtended}</span>
      </Doc>
      <Blank />
      <Region title="How I approach engineering">
        {principles.map((p, i) => (
          <div key={p.title}>
            <L><T.ann>@Principle</T.ann>(<T.num>{i + 1}</T.num>, <T.str>&quot;{p.title}&quot;</T.str>)</L>
            <L><T.cmt>{"    // "}</T.cmt><span className="doc-prose inline-block align-top text-text-2">{p.body}</span></L>
          </div>
        ))}
      </Region>
      <Blank />
      <Region title="Background" defaultOpen={false}>
        <L indent={1}><T.kw>val</T.kw> <T.prop>education</T.prop> = <T.fn>listOf</T.fn>(</L>
        {education.map((e, i) => (
          <DocItem key={e.school} index={i + 1} indent={2}>
            <span className="text-text-bright">{e.degree}</span>, {e.school} · {e.period} · {e.location}
          </DocItem>
        ))}
        <L indent={1}>)</L>
        <L indent={1}><T.kw>val</T.kw> <T.prop>languages</T.prop> = <T.fn>mapOf</T.fn>(</L>
        {languages.map((l, i) => (
          <L key={l.name} indent={2}><T.str>&quot;{l.name}&quot;</T.str> <T.kw>to</T.kw> <T.str>&quot;{l.level}&quot;</T.str>{i < languages.length - 1 ? "," : ""}</L>
        ))}
        <L indent={1}>)</L>
        <L indent={1}><T.kw>val</T.kw> <T.prop>certifications</T.prop> = <T.fn>listOf</T.fn>(</L>
        {certifications.map((c, i) => (
          <DocItem key={c.name} index={i + 1} indent={2}>
            <span className="text-text-bright">{c.name}</span> — {c.issuer}, {c.year}
          </DocItem>
        ))}
        <L indent={1}>)</L>
      </Region>
    </Lines>
  );
}
