"use client";

import type { Experience } from "@/data/experience";
import { Blank, Doc, DocItem, L, Lines, ListOf, Region, Str, T, Val } from "../code/Code";

export function ExperienceFile({ job }: { job: Experience }) {
  const current = job.end === "Present";
  return (
    <Lines>
      <L><T.kw>package</T.kw> portfolio.experience</L>
      <Blank />
      <L>
        <T.ann>@Role</T.ann>(period = <Str>{job.period}</Str>, location = <Str>{job.location}</Str>
        {current ? <>, current = <T.kw>true</T.kw></> : null})
      </L>
      <L><T.kw>class</T.kw> <T.type>{job.file}Experience</T.type> : <T.type>Experience</T.type> {"{"}</L>
      <Blank />
      <Val name="company" value={job.company} comment={job.companyNote} />
      <Val name="role" value={job.role} />
      <Val name="period" value={job.period} />
      <Blank />
      <ListOf name="stack" items={job.stack} />
      <L>{"}"}</L>
      <Blank />
      <Doc title="Summary">
        <span>{job.summary}</span>
      </Doc>
      {job.points.length > 0 ? (
        <>
          <Blank />
          <Region title="Contributions">
            {job.points.map((p, i) => (
              <DocItem key={p} index={i + 1} indent={1}>{p}</DocItem>
            ))}
          </Region>
        </>
      ) : null}
    </Lines>
  );
}
