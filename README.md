# Fachri Ahmad — Portfolio

Personal portfolio: React + TypeScript + Vite, Tailwind CSS, Framer Motion.
Fonts: Plus Jakarta Sans and JetBrains Mono, bundled via `@fontsource`.

## Running locally

Requires Node.js 20+.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # typecheck + production build into dist/
npm run preview    # serve dist/ at http://localhost:4173
```

## Editing content

**All** text lives in `src/data/content.ts`: profile, stats, About, Journey, projects plus their case
studies, skills, awards, and contact. Search for `[` to find every placeholder that is still unfilled
before going live.

### CV

Put the PDF at `public/cv/fachri-ahmad-cv.pdf` (the path is in `profile.links.cv`).

### Images

Source photos go in `assets-src/`. Register them in `scripts/optimize-images.mjs`, then run:

```bash
npm run images
```

The script writes WebP files to `public/images/`. Photos of me are converted to black and white;
project screenshots keep their colour. To add a screenshot for a project, generate
`public/images/projects/<name>-640.webp` and `-1200.webp`, then set `image: { name, alt }` on that
project in `content.ts`.

## Design system

Tokens live in `tailwind.config.ts`. Colours and font sizes **replace** the Tailwind defaults, so
only these are available:

| Group     | Tokens |
| --------- | ------ |
| Colours   | `bg` `surface` `line` `fg` `muted` `accent` `accent-ink` |
| Font size | `label` 12 · `small` 14 · `body` 16 · `lead` 20 · `h3` 28 · `h2` 40 · `display` 72 |
| Spacing   | `page` 64 / `page-sm` 24 · `section` 128 / `section-sm` 80 · `gutter` 24 · `touch` 44 |
| Other     | `max-w-content` 1200 · `rounded-card` 16 · `aspect-portrait` / `map` / `card` |

Shared classes are in `src/index.css`: `.container-page`, `.section-label`, `.section-title`, `.card`,
`.btn-primary`, `.btn-ghost`, `.icon-btn`, `.tag`, `.text-link`.

## Structure

```
src/
├─ data/content.ts          all site content
├─ pages/                   Home, CaseStudy (/projects/:slug), NotFound
├─ components/
│  ├─ layout/               Navbar, Footer
│  ├─ sections/             Hero, Stats, About, Journey (+ map), Projects, Skills, Awards, Contact
│  ├─ projects/             ProjectCard, ProjectCover
│  └─ ui/                   SectionHeader, Reveal, icons, SkillIcon
└─ lib/                     motion (durations & variants), router (small history router)
```

## Deployment (current setup)

This code lives on the **`vite-portfolio`** branch of the `Fachr1Ahmad/fachriahmad` repo. `main` in
that repo is the live Next.js site and is unaffected. Two Vercel projects watch the same repo:

| Vercel project    | Builds                   | How it is separated |
| ----------------- | ------------------------ | ------------------- |
| `fachriahmad`     | `main` (live Next.js)    | `ignoreCommand` in this `vercel.json` skips the build when `PORTFOLIO_TARGET` is not `vite` |
| `fachri-portfolio` | `vite-portfolio` (production) | env `PORTFOLIO_TARGET=vite`; Ignored Build Step skips every other branch |

So `git push` from this folder deploys automatically to https://fachri-portfolio-lyart.vercel.app.

## Deploying to Vercel (from scratch)

`vercel.json` already rewrites every path without a file extension to `index.html`, so
`/projects/...` keeps working on refresh.

**Option A — GitHub + dashboard (auto-deploys on every push):**

1. `git init && git add . && git commit -m "Initial portfolio"`
2. Create a GitHub repo, then `git remote add origin <url>` and `git push -u origin main`.
3. At vercel.com → *Add New… → Project* → import that repo. The framework (Vite) is detected
   automatically: build command `npm run build`, output `dist`. Click *Deploy*.

**Option B — CLI:**

```bash
npm i -g vercel
vercel          # preview deploy (asks to link/create a project the first time)
vercel --prod   # production
```
