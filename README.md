# Card Workspace — Website

Documentation and marketing site for the **Card Workspace** Obsidian plugin.
Built with [Astro](https://astro.build/) + [Starlight](https://starlight.astro.build/),
bilingual (English / 简体中文), and deployed to GitHub Pages.

## Site configuration

The site is configured for the `kenanlian/card-workspace` GitHub Pages
**project site**, served at:

```
https://kenanlian.github.io/card-workspace/
```

`base` in `astro.config.mjs` (`/card-workspace`) must always match your
repository name. If you rename the repo, update `base` accordingly.
If you move the site to another account, update `site` in `astro.config.mjs`.
Plugin repository and release links live separately in `src/content/site.ts`.

## Develop

```bash
npm install
npm run dev
```

Open the printed local URL (paths live under `/card-workspace/`).

## Build

```bash
npm run build     # output in ./dist
npm run preview   # preview the production build
```

## Deploy (GitHub Pages)

1. Use the `kenanlian/card-workspace` repository, or update the site configuration for your own repository.
2. In the repo: **Settings → Pages → Build and deployment → Source = GitHub Actions**.
3. Push to `main`. The workflow in `.github/workflows/deploy.yml` builds and publishes automatically.

## Content structure

```
src/content/docs/
├── en/                              # English
│   ├── index.mdx                    # splash; imports <Landing locale="en" />
│   ├── guides/
│   │   ├── introduction.md
│   │   ├── installation.md
│   │   ├── getting-started.md
│   │   ├── navigation.md
│   │   ├── property-filters.md
│   │   ├── linked-notes.md
│   │   ├── card-boxes.md
│   │   ├── browsing-cards.md
│   │   └── writing-and-organizing.md
│   ├── updates/                     # recent updates, grouped by roughly five releases
│   │   ├── 1-0-0-to-1-0-5.md
│   │   ├── 1-1-2-to-1-1-6.md
│   │   ├── 1-1-7-to-1-2-1.md
│   │   ├── 1-2-2-to-1-2-6.md
│   │   ├── 1-2-7-to-1-3-3.md
│   │   └── 1-3-4.md
│   └── reference/
│       ├── settings.md
│       ├── commands-and-menus.md
│       └── limits-and-privacy.md
└── zh/                              # 简体中文 (mirrors the English structure)
    ├── index.mdx
    ├── guides/
    ├── reference/
    └── updates/
```

Splash landing components live in `src/components/landing/`. Graphite Index
tokens and Starlight chrome live in `src/styles/`. `designs/` contains independent
design prototypes and icon handoff assets; it is not deployed.

Current manual labels and translations live in `src/product-docs.mjs`. The sidebar in `astro.config.mjs` appends historical updates.

Documentation pages use relative Markdown links to their `.md` source files so
the same tree can be opened as an Obsidian vault. `src/remark-obsidian-links.mjs`
validates those targets and rewrites them to deployed Starlight routes during
the build.

## Updating product documentation

The shared product version is in `src/content/site.ts`. Document the tagged
plugin release, since its working tree may already contain unreleased features.
Keep both locales in sync, summarize about five published releases per update
page, and add each page to the manual sidebar with the newest group first.
The first reserved range, 1.0.0–1.0.5, contains the three actual 1.0 releases;
the 1.2.7–1.3.3 group also identifies the unpublished 1.3.1 tag separately.
The landing page, guides, and reference describe the release identified by
`VERSION`. Check those descriptions against the new tag and review intervening
releases before updating the version. Keep historical update pages as release records.

Getting started and Navigation reuse bilingual workspace screenshots that
follow the site's light or dark theme. See
[the screenshot guide](docs/screenshot-plan.md) for current placement and future
captures.

## Homepage media

The interactive desk and writing section share a temporary draft in memory.
Their bilingual example notes live in `src/content/reading.json`. Real Obsidian
captures are separate from the simulation. See [capture notes and photo credits](src/assets/quiet/README.md)
for the source versions, framing and licensing. Each locale needs every screenshot
listed in `src/content/landing.ts`. The earlier [video project](videos/README.md)
remains independent of the build.

After building, run `npm run check:landing` with Playwright Chromium installed.
Set `CW_EVIDENCE` to a directory outside the site to save screenshots and a JSON
report, including additional high-density and narrow-screen checks.

## Share the manual with an AI assistant

The copy button shares the current language's public overview, for example
`https://kenanlian.github.io/card-workspace/en/llms.txt`. Each topic is also
available at its own Markdown URL, such as `/card-workspace/zh/guides/card-boxes.md`.
Download `llms-full.txt` from the same locale for an offline copy.

Add current topics in both languages and in `src/product-docs.mjs`, which sets
the sidebar and export order. Each topic owns one visible decision passage.
Use the same unique `fragment` ID in both languages and place it once in
`knowledgeGroups` in goal order. Wrap complete paragraphs, lists or tables
in standalone comments with blank lines around them. For example, the source
of a passage in the writing guide looks like this.

```md
<!-- knowledge:write -->

**What should change?** Describe the action, its scope, and any limits here.
Link to the [related guide](./navigation.md) for the next step.

<!-- /knowledge:write -->
```

Keep the actual product rules in the visible passage. Include a practical
goal, viable combinations, conflicts or alternatives, and what persists.
The overview links each passage to its own topic and reuses its resolved
Markdown. Keep relative links in the source (including workflows). The
full download includes all current topics with local anchors. Keep release
links in their own paragraph. Updates and splash pages stay outside the manual.

Review each language against the tagged plugin. Aim for about 2–4K tokens
for the overview and 1–4K per topic. Short workflows and longer settings
references are fine. Trim repetition without dropping steps or truncating files.
Update the decision scenarios in `scripts/check-knowledge.mjs` when behavior
or wording changes.

After `npm run build`, run `npm run check:manual` to verify the exports and
report approximate o200k_base token counts. With Playwright Chromium installed
(`npx playwright install chromium`), run `npm run check:browser` for a local
preview test of both languages, clipboard, downloads, navigation and search.
