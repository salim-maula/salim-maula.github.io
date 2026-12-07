import { experience } from "@/data/experience";
import { projects } from "@/data/work";
import { skillGroups } from "@/data/skills";

/**
 * The virtual project the IDE browses. Every file maps to real portfolio data;
 * the tree is derived, never hand-maintained.
 */
export type FileKind =
  | "welcome"
  | "readme"
  | "about"
  | "experience"
  | "project"
  | "skills"
  | "gradle"
  | "contact";

export type IdeFile = {
  type: "file";
  /** Path from the project root, e.g. `app/projects/Walt.kt` */
  path: string;
  name: string;
  ext: "kt" | "kts" | "md" | "vue";
  kind: FileKind;
  /** Slug / file key into the data source, when the file wraps one record. */
  ref?: string;
  pinned?: boolean;
};

export type IdeFolder = {
  type: "folder";
  path: string;
  name: string;
  children: IdeNode[];
  open?: boolean;
};

export type IdeNode = IdeFile | IdeFolder;

const ext = (name: string) => name.slice(name.lastIndexOf(".") + 1) as IdeFile["ext"];

const file = (dir: string, name: string, kind: FileKind, extra: Partial<IdeFile> = {}): IdeFile => ({
  type: "file",
  path: dir ? `${dir}/${name}` : name,
  name,
  ext: ext(name),
  kind,
  ...extra,
});

const folder = (dir: string, name: string, children: IdeNode[], open = false): IdeFolder => ({
  type: "folder",
  path: dir ? `${dir}/${name}` : name,
  name,
  children,
  open,
});

export const PROJECT_NAME = "mobile-portfolio";

export const fileTree: IdeFolder = folder(
  "",
  PROJECT_NAME,
  [
    folder(
      PROJECT_NAME,
      "app",
      [
        folder(`${PROJECT_NAME}/app`, "profile", [
          file(`${PROJECT_NAME}/app/profile`, "About.kt", "about", { pinned: true }),
        ], true),
        folder(
          `${PROJECT_NAME}/app`,
          "experience",
          experience.map((job) => file(`${PROJECT_NAME}/app/experience`, `${job.file}.kt`, "experience", { ref: job.file })),
          true,
        ),
        folder(
          `${PROJECT_NAME}/app`,
          "projects",
          projects.map((p) => file(`${PROJECT_NAME}/app/projects`, p.file, "project", { ref: p.slug })),
          true,
        ),
        folder(
          `${PROJECT_NAME}/app`,
          "skills",
          [
            file(`${PROJECT_NAME}/app/skills`, "build.gradle.kts", "gradle"),
            ...skillGroups.map((g) => file(`${PROJECT_NAME}/app/skills`, `${g.file}.kt`, "skills", { ref: g.file })),
          ],
          false,
        ),
        folder(`${PROJECT_NAME}/app`, "contact", [
          file(`${PROJECT_NAME}/app/contact`, "Contact.kt", "contact"),
        ], true),
      ],
      true,
    ),
    file(PROJECT_NAME, "Welcome.kt", "welcome", { pinned: true }),
    file(PROJECT_NAME, "README.md", "readme"),
  ],
  true,
);

function flatten(node: IdeNode, out: IdeFile[] = []): IdeFile[] {
  if (node.type === "file") out.push(node);
  else node.children.forEach((c) => flatten(c, out));
  return out;
}

export const allFiles: IdeFile[] = flatten(fileTree);

export const filesByPath = new Map(allFiles.map((f) => [f.path, f]));

export function findFile(path: string): IdeFile | undefined {
  return filesByPath.get(path);
}

export function fileByKind(kind: FileKind, ref?: string): IdeFile | undefined {
  return allFiles.find((f) => f.kind === kind && (ref === undefined || f.ref === ref));
}

/** Folders that start expanded. */
export const defaultOpenFolders: string[] = (function collect(node: IdeNode, out: string[] = []) {
  if (node.type === "folder") {
    if (node.open) out.push(node.path);
    node.children.forEach((c) => collect(c, out));
  }
  return out;
})(fileTree);

/** Tabs open on first load. */
export const defaultTabs = [`${PROJECT_NAME}/Welcome.kt`, `${PROJECT_NAME}/app/profile/About.kt`];

export const languageOf: Record<IdeFile["ext"], string> = {
  kt: "Kotlin",
  kts: "Kotlin Script",
  md: "Markdown",
  vue: "Vue",
};

/** Breadcrumb segments for the editor header, project root omitted. */
export function crumbs(path: string): string[] {
  return path.split("/");
}
