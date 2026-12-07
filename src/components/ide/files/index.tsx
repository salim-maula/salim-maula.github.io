"use client";

import type { IdeFile } from "@/ide/files";
import { experience } from "@/data/experience";
import { projects } from "@/data/work";
import { skillGroups } from "@/data/skills";
import { AboutFile } from "./AboutFile";
import { ContactFile } from "./ContactFile";
import { ExperienceFile } from "./ExperienceFile";
import { ProjectFile } from "./ProjectFile";
import { ReadmeFile } from "./ReadmeFile";
import { GradleFile, SkillGroupFile } from "./SkillsFile";
import { WelcomeFile } from "./WelcomeFile";

/** Renders the editor body for a virtual file. */
export function FileContent({ file }: { file: IdeFile }) {
  switch (file.kind) {
    case "welcome":
      return <WelcomeFile />;
    case "about":
      return <AboutFile />;
    case "readme":
      return <ReadmeFile />;
    case "contact":
      return <ContactFile />;
    case "gradle":
      return <GradleFile />;
    case "skills": {
      const g = skillGroups.find((x) => x.file === file.ref);
      return g ? <SkillGroupFile group={g} /> : null;
    }
    case "experience": {
      const job = experience.find((x) => x.file === file.ref);
      return job ? <ExperienceFile job={job} /> : null;
    }
    case "project": {
      const p = projects.find((x) => x.slug === file.ref);
      return p ? <ProjectFile project={p} file={file} /> : null;
    }
  }
}
