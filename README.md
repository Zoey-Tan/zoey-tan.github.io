# Zoey Xiaochen Tan Academic Website

First structured version of a personal academic website for `Zoey-Tan.github.io`, built with Astro, TypeScript, Tailwind CSS, and MDX support.

## Install

```bash
npm install
```

## Local Development

```bash
npm run dev
```

## Build and Preview

```bash
npm run build
npm run preview
```

`npm run build` runs `astro check` before producing the static site in `dist/`.

## Deployment

The project is configured as a GitHub Pages user site:

- Site URL: `https://zoey-tan.github.io`
- Astro `site`: configured in `astro.config.mjs`
- No project `base` path is set, because this is a user site rather than a project page.
- Deployment workflow: `.github/workflows/deploy.yml`

The `Zoey-Tan` GitHub account is already signed in through GitHub CLI. To
create the public user-site repository and publish for the first time, run
from this project folder:

```bash
npm run build
git init -b main
git add .
git commit -m "Launch personal website"
gh repo create Zoey-Tan/zoey-tan.github.io --public --source=. --remote=origin --push
```

In the repository's **Settings → Pages**, choose **GitHub Actions** under
**Build and deployment → Source**. The existing workflow builds and deploys
on pushes to `main`. Check the **Actions** tab for the deployment result, then
visit `https://zoey-tan.github.io/`.

Later changes only need `git add .`, `git commit -m "Describe change"`, and
`git push` to publish a new version.

## Where to Edit

Core identity and hero text:

- `src/config/site.ts`

Section visibility and navigation:

- `src/config/sections.ts`

Supported section modes:

- `homepage-only`
- `page-only`
- `featured-and-page`
- `hidden`

Structured content:

- `src/data/publications.json`
- `src/data/projects.json`
- `src/data/presentations.json`
- `src/data/teaching.json`
- `src/data/service.json`
- `src/data/funFacts.json`

Routes:

- `/`
- `/about`
- `/publications`
- `/projects`
- `/projects/[slug]`
- `/presentations`
- `/teaching`
- `/cv`
- `/notes`

`/notes` exists but is hidden from the navigation by default.

## Images and CV

Project images:

- `public/images/projects/`

Publication images:

- `public/images/publications/`

Profile images:

- `public/images/profile/`

The homepage CV link and the separate `/cv` page both point to
`public/CV_xt229_2026.pdf`. The web summary on `/cv` is still being prepared.

## Design Notes

The current aesthetic is a dark academic and technical lab style:

- deep Cambridge-blue/navy background
- pale blue and off-white primary text
- muted blue-grey secondary text
- restrained cyan-blue accents
- subtle borders, panels, and signal motifs
- no pastel palette, heavy cyberpunk treatment, or generic academic template styling

The design system lives in:

- `src/styles/global.css`
- `tailwind.config.mjs`

Light-theme tokens are included for future support, but no visible theme toggle is implemented yet.

## Content Notes

Most entries are explicit placeholders. Update claims, venues, collaborators, links, dates, and publication details before treating the site as final public copy.
