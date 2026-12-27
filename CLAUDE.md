@AGENTS.md

# Guide to this repository

Static, bilingual (de/en) Astro 7 sites in a pnpm workspace. `README.md` is
the user-facing overview; this file is the working knowledge on top of it.

## Map

```text
packages/core/src/          @websites/core (exports in its package.json)
  base.ts                   BASE, withBase(), stripBase()
  i18n.ts                   languages, locales, Lang, Localized<T>,
                            createTranslator(), createRoutes()
  content.ts                zod `localized` / `localizedList`
  styles/base.css           reset, skip link, focus, motion, print;
                            header lists the CSS variables a site must define
  components/Document.astro HTML shell (SeoHead + skip link + header/footer slots)
  components/SeoHead.astro  canonical, hreflang, OG, noindex
  components/JsonLd.astro
  components/legal/         Impressum, LegalArticle, privacy/* (Datenschutz
                            building blocks: Controller, HetznerHosting, …)
sites/cv/                   CV site, not live yet (staging only)
sites/ex-nihilo/            classical duo, live at duo-ex-nihilo.de
```

Each site: `astro.config.mjs`, `src/pages/{de,en}/…`, `src/components/pages/*Page.astro`
(the real page body, shared by both languages), `src/layouts/BaseLayout.astro`,
`src/i18n/{ui,utils}.ts`, `src/content/` + `src/content.config.ts`,
`src/lib/` (collection queries, sorting, Intl formatting), `src/styles/tokens.css`.

## How the pieces fit

- **Base path.** Staging serves each site at `/websites/<site>/` on GitHub
  Pages, production at `/`. `astro.config.mjs` reads `SITE_URL` and
  `BASE_PATH` (defaults = staging). Every internal href must go through
  `withBase()` / `localizedPath()` — never hard-code `/de/…`. The QA
  checklist greps `dist/` for `href="/(de|en)` to catch this.
- **Pages.** A language page is a thin wrapper:
  `pages/de/lebenslauf.astro` → `<BaseLayout lang="de" title description>` →
  `<CvPage lang="de" />`. A new page means: add its key to `pages` and both
  slugs to `slugMap` in `src/i18n/utils.ts`, add `nav.*` strings to both
  languages in `src/i18n/ui.ts`, create both `pages/de/<slug>.astro` and
  `pages/en/<slug>.astro`, and the body in `components/pages/`.
- **Root `/`** (`pages/index.astro`) is a noindex language picker that
  redirects by `navigator.language`; it is filtered out of the sitemap.
- **Legal pages** (`de/impressum`, `de/datenschutz`) exist only in German and
  pass `hideAlternates` to the layout. The CV site composes them from
  `@websites/core/components/legal/*` with data from `src/data/profile.ts`
  (incl. `serverLogs`, which must match the real server config). ex nihilo
  still hand-writes its Datenschutz and has `[…]` placeholders — not ready
  for a legal review.
- **UI strings:** `ui = { de: {...}, en: {...} }` with identical keys;
  `useTranslations(lang)` returns `t(key)`, typed by the key set.
- **Content:** YAML/MD collections validated with zod; bilingual fields use
  `localized`. CV dates are `2022-05` or a bare year (`partialDate`), no
  `end` = current. ex nihilo photos require `alt` (build fails without it);
  press quotes keep original wording.
- **Dates/numbers** via `Intl` with `locales[lang]`, never hand-built.
- **Styles:** site tokens in `tokens.css` (imports core `base.css`), scoped
  `<style>` in components. Fonts are `@fontsource-variable/*` packages
  imported in `BaseLayout.astro`.
- **Client JS** only where a feature needs it (plain `<script>`, no
  framework): ex nihilo's mobile drawer (Header), contact form (builds a
  mailto, honeypot field `company`) and `VideoEmbed` (YouTube-nocookie iframe
  loaded only after a click — the one allowed third-party request).
- **Staging noindex:** CI sets `PUBLIC_NOINDEX=true`, read in `SeoHead`.
- **robots.txt:** generated in cv (`pages/robots.txt.ts`), static file in
  ex nihilo (`public/robots.txt`).

## Commands (repo root)

```
pnpm install
pnpm dev:cv | pnpm dev:ex-nihilo     # or `pnpm astro dev --background` in the site folder (see AGENTS.md)
pnpm build                           # all sites → sites/<site>/dist/
pnpm --filter cv build               # one site
pnpm format:read && pnpm lint && pnpm astro:check && pnpm build   # = CI checks
pnpm format:write
```

`astro:check` fails on warnings (`--minimumFailingSeverity warning`). ESLint
includes `jsx-a11y-strict` for `.astro` files. Prettier formats `.astro`;
`.editorconfig`: 2 spaces, LF, 80 columns.

## CI/CD

- `checks.yml` (PRs, and first stage of deploy): format, lint, astro check,
  build, offline lychee link check.
- `deploy.yml` on push to `main`: every site in `SITES` → GitHub Pages
  staging; each entry of the `production` matrix → built with its
  `SITE_URL`, rsynced to its Hetzner web root. cv's matrix entry is
  commented out until its domain exists (`docs/hosting.md`).
- Dependabot: weekly, grouped (astro, lint); never auto-bumps TypeScript or
  Astro majors.

## Gotchas

- `pnpm-workspace.yaml` pins `@emnapi/runtime` to 1.x, otherwise
  `astro check` fails to load. Don't remove the override.
- ex nihilo pins `astro` exactly (`7.4.12`); cv uses `^`.
- ex nihilo's page keys are German (`medien`, `konzerte`, …) even for the
  English routes; cv's are English.
- `VideoEmbed.astro` declares its own `Lang` type instead of importing it.
- Adding a site: new folder under `sites/` with the same structure, add it
  to `SITES` (and later the production matrix) in `deploy.yml`, a `dev:<site>`
  script in the root `package.json`, and the README table.
- ex nihilo release gates: `sites/ex-nihilo/docs/performance-budget.md`
  (0 KB render-blocking JS, Lighthouse ≥ 90) and `qa-checklist.md`.
