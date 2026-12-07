# Design direction

The portfolio is an IDE first and a portfolio second. The whole page is a working
Android Studio / JetBrains-style workspace; every piece of portfolio content is a
file in a virtual project, opened in an editor. There is no landing page, hero,
card grid or marketing section anywhere.

## Shell

```
┌──────────────────────────────────────────────────────────────┐
│ Top toolbar: SALIM.DEV · MobilePortfolio · main · Pixel 9 Pro · ▶ Run │
├──────────────┬───────────────────────────────┬────────────┬──┤
│ Project tree │ Editor tabs + breadcrumb      │ Tool window│▌ │
│ (200–420px)  │ numbered, syntax-coloured     │ (300–520px)│▌ │  ▌ = tool strip
│              │ file body                     │ Preview /  │▌ │
│              ├───────────────────────────────┤ Structure /│▌ │
│              │ Bottom panel (optional)       │ Inspector /│▌ │
│              │ Terminal · Build · Problems   │ Git / Build│▌ │
├──────────────┴───────────────────────────────┴────────────┴──┤
│ Status bar: Terminal · main · ✓ No issues · Ln, Col · UTF-8 · LF · Kotlin · Jakarta │
└──────────────────────────────────────────────────────────────┘
```

Panes are resizable by dragging their hairline dividers. The three tool windows
(explorer, right panel, bottom panel) each open and close like their IDE counterparts.

## Content as files

`src/ide/files.ts` derives a project tree from the data files:

```
mobile-portfolio
├── app
│   ├── profile/About.kt              profile.ts
│   ├── experience/<Company>.kt       experience.ts, one file per role
│   ├── projects/<Product>.kt|.vue|.md work.ts, one file per product
│   ├── skills/build.gradle.kts       primaryStack as dependencies { }
│   ├── skills/<Group>.kt             one module per skill group
│   └── contact/Contact.kt            profile.ts
├── Welcome.kt                        pinned, opens first
└── README.md
```

Each file body is a hybrid: a Kotlin-style header (`@ProductionApp class Walt { val … }`)
followed by readable prose inside KDoc blocks and foldable `// region` sections.
Prose is set in the interface sans at 14px so it stays readable; only the declarations
are monospaced. Nothing is invented; every value comes from `src/data/*`.

## Tool windows

- **Preview** shows a device frame whose abstract screen follows the open file
  (project screens reuse each product's own `visual`; profile, skills, contact and
  experience have purpose-built abstract layouts). Toolbar chips: 100% · Portrait ·
  Pixel 9 Pro · API 35.
- **Structure** is an outline of the open file. **Inspector** is its metadata table.
- **Git** renders the career as a commit log on `main`. **Build** is availability and metrics.
- **Bottom panel**: Terminal (`whoami`, `role`, …), Build console (replays on ▶ Run),
  Problems (none), Logcat (store publications derived from project links).

## Palette and type

JetBrains Dark: editor `#1E1F22`, sidebar `#18191C`, toolbar `#2B2D30`, border `#323438`,
text `#BCBEC4` / `#8B8D91`, selection `#2E436E`. Syntax: keyword `#CF8E6D`, string `#6AAB73`,
annotation `#B3AE60`, comment `#7A7E85`, number `#2AACB8`, function `#56A8F5`, property
`#C77DBB`, blue accent `#589DF6`. No gradients, no glass, 4px radii.

JetBrains Mono in the editor, terminal and status bar; Inter for panels and prose.

## Interaction

Explorer folders expand, files open as tabs (Welcome.kt and About.kt are pinned), tabs
close, `// region` blocks fold, clicking a line moves the caret shown in the status bar,
⌘K / Ctrl+K opens the command palette (Open About/Experience/Projects/Skills/Contact,
Toggle Terminal, Toggle Device Preview, Run), ▶ Run replays the build console, and the
open file is mirrored into the URL hash for deep links. Transitions are 150–220 ms.

## Mobile

Not a shrunken IDE. Below 1024px the shell is toolbar → tabs → editor → tool-window
bar → status bar. Files, Preview and Terminal open as slide-over panels (left, right,
bottom). Tap targets are 44px+.
