# Salim Maula Hudzaifah — Portfolio

Personal portfolio built as an Android Studio / JetBrains-style IDE. The whole page is a
workspace: a project tree on the left, portfolio content opened as files in a code editor,
a device preview tool window on the right, a terminal at the bottom and a status bar. The
visual and interaction rules are in [DESIGN.md](DESIGN.md).

## Stack

Matches the `revamp-kolink` setup: **Next.js 15.5.25** (App Router) · React 19 · TypeScript ·
**Tailwind CSS v4** · framer-motion · lucide-react · clsx + tailwind-merge.

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # production build -> .next
npm run build:check  # verification build -> .next-verify (safe while dev is running)
npm run lint
```

**Do not run `npm run build` while `npm run dev` is up.** Both write to `.next`, so the
production build overwrites the chunks the dev server is serving and every request then fails
with `Cannot find module './718.js'`. Use `npm run build:check` instead — it sets
`NEXT_DIST_DIR=.next-verify` (wired up in `next.config.ts`) so the two never touch the same
folder. If a dev server has already been clobbered, `rm -rf .next` and restart it.

## Editing content

All copy lives in `src/data/` — no JSX edits needed for routine updates.

| File | Holds | Appears as |
|---|---|---|
| `src/data/profile.ts` | Name, role, contact, availability, positioning, SEO copy, metrics, principles | `Welcome.kt`, `About.kt`, `Contact.kt`, `README.md`, Build panel |
| `src/data/work.ts` | Every project. `file` is its name in the tree; `visual` describes its abstract preview screen | `app/projects/<file>` |
| `src/data/experience.ts` | Job history, newest first. `file` is the tree name; `end: "Present"` marks the current role | `app/experience/<file>.kt`, Git panel |
| `src/data/skills.ts` | `primaryStack`, skill groups (`file` = module name), education, certifications, languages | `build.gradle.kts`, `app/skills/<file>.kt`, About.kt background |
| `src/data/engineering.ts`, `src/data/site.ts` | Capability areas and section labels kept from the previous layout | not rendered by the IDE today |

The tree itself is derived in `src/ide/files.ts`; adding a project or role adds a file
automatically. `src/ide/preview.ts` decides what the device preview shows per file.

### Device screens

No real screenshots exist in the repository, so the preview shows **abstract screens**:
neutral skeleton blocks plus labels taken from the data (channels, warehouse modules,
workflow steps, stack names). Layouts live in `src/components/device/AppScreen.tsx`. To show a
real screenshot later, render an `<Image>` inside `DeviceFrame` for that file instead.

## Design system

Tokens are defined once in `src/app/globals.css` under `@theme` (JetBrains Dark palette):

- **Surfaces** — `editor` `#1E1F22`, `sidebar` `#18191C`, `toolbar` `#2B2D30`, `surface`, `hover`,
  `selected` `#2E436E`, `border` `#323438`, `border-strong`
- **Text** — `text` `#BCBEC4`, `text-2` `#8B8D91`, `text-3`, `text-bright` `#DFE1E5`
- **Syntax** — `kw`, `green` (strings), `ann`, `cmt`, `num`, `fn`, `purple` (properties), `blue`, `orange`, `red`
- **Type** — JetBrains Mono (editor, terminal, status bar) · Inter (panels, prose), via `next/font/google`

Utilities: `code-lines` / `code-line` (CSS-counter line numbers), `doc-prose` (readable KDoc
body), `ide-btn` / `ide-btn-active`, `panel-title`, `caret`.

## Interaction

Everything behaves like the IDE it imitates: folders expand, files open as tabs (pinned
tabs cannot be closed), `// region` blocks fold, clicking a line moves the caret shown in
the status bar, panes resize by dragging their dividers, ▶ Run replays the build console,
⌘K / Ctrl+K opens the command palette, and the open file is mirrored into the URL hash so
`/#/mobile-portfolio/app/projects/Walt.kt` deep-links to a file. Framer Motion drives the
palette, mobile slide-overs and preview crossfade (150–220 ms); all of it collapses under
`prefers-reduced-motion`.

## Structure

```
src/
  app/
    layout.tsx        fonts, metadata, Person JSON-LD, skip link
    page.tsx          renders <IdeShell />
    not-found.tsx, sitemap.ts, robots.ts, icon.svg, opengraph-image.tsx
    globals.css       design tokens + editor utilities
  ide/
    files.ts          virtual project tree derived from data
    preview.ts        file -> device screen spec
  components/
    ide/
      IdeShell        state (tabs, folders, panels, cursor), keyboard, hash deep links, layout
      TopBar, ProjectExplorer, EditorTabs, Editor, StatusBar, MobileNav, Resizer, FileIcon
      RightPanel      tool strip + Preview / Structure / Inspector / Git / Build
      BottomPanel     Terminal / Build console / Problems / Logcat
      CommandPalette  ⌘K search over commands and files
      code/Code.tsx   Lines, L, tokens, Val, ListOf, Doc, Region, Link
      files/          one renderer per file kind (Welcome, About, Experience, Project, Skills, Contact, README)
    device/           DeviceFrame (phone / PDA), AppScreen (abstract layouts)
    LocalTime         live Jakarta clock
  data/               all content
  lib/                cn (clsx + tailwind-merge), site (siteUrl)
```

## Accessibility notes

- Skip-to-content link, visible focus rings, 44px+ targets on mobile controls
- Explorer is `role="tree"`, tabs are `role="tablist"`, the palette and slide-overs are
  `role="dialog"` with Escape to close; the active file carries `aria-current`
- Device frames are `role="img"` with a label; the abstract screen inside is `aria-hidden`
- Prose inside KDoc blocks is 14px Inter for readability; syntax colours are decoration only
- All motion collapses under `prefers-reduced-motion`
- `LocalTime` renders after mount to avoid a hydration mismatch

## Deploying

### GitHub Pages (salim-maula.github.io)

```bash
npm run build:pages   # static export -> ./out
```

Pushing to `main` runs `.github/workflows/deploy.yml`, which builds and publishes `./out`.
In the repo: **Settings -> Pages -> Source: GitHub Actions** (not "Deploy from a branch").

Three things Pages needs that a normal Next build does not give you, all handled already:

| Problem | Why it breaks Pages | Handled by |
|---|---|---|
| No Node server | `next start` and on-demand image optimisation cannot run | `output: "export"` + `images.unoptimized` in `next.config.ts`, gated behind `NEXT_EXPORT` |
| `_next/` directory | Jekyll hides underscore-prefixed paths, so every asset 404s | `.nojekyll`, written by `scripts/pages-postbuild.mjs` |
| Extensionless `opengraph-image` | Pages sets Content-Type from the extension, so crawlers get `application/octet-stream` | Same script renames it to `.png` and rewrites every reference |

`metadataBase` in `src/app/layout.tsx` also has to be set, otherwise `og:image` is emitted as
`http://localhost:3000/...` and link previews break. Override it with `NEXT_PUBLIC_SITE_URL`.

**This is a user site**, served from the domain root, so no `basePath` is needed. If you ever
move it to a project repo (`salim-maula.github.io/portfolio`), add `basePath: "/portfolio"` and
`assetPrefix` to `next.config.ts` or every asset will 404.

**Trade-off:** static export disables Next's image optimiser, so images ship as-is. The two
photos used on the page are therefore pre-sized WebP files (`salim-portrait-environmental.webp`
81 KB, `workspace-android-studio.webp` 48 KB). The original JPEGs stay in `src/assets/` as
sources; if you add more photos, pre-size them the same way.

### Vercel or any Node host

```bash
npm run build && npm start
```

`npm run build` stays a normal server build, so image optimisation keeps working there.
