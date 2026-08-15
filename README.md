# Avneep Singh — Portfolio

Personal portfolio site built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Development

```bash
npm install
npm run dev
```

## Editing content

All resume/profile content (bio, experience, projects, skills, achievements, contact links) lives in
[`src/data/content.ts`](src/data/content.ts) — edit that file to update the site without touching components.

To replace the downloadable CV, swap [`public/Avneep_Singh_CV.pdf`](public/Avneep_Singh_CV.pdf) and update
`resumeUrl` in `src/data/content.ts` if the filename changes.

## Deployment (GitHub Pages)

This repo is set up to deploy automatically via GitHub Actions
([`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)) on every push to `main`.

One-time setup after pushing to GitHub:

1. Push this repo to `github.com/AvneepSingh/AvneepSingh.github.io`.
2. In the repo settings, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main` — the workflow builds and deploys automatically.
4. The site will be live at `https://avneepsingh.github.io/`.

Because this is a *user* Pages site (`<username>.github.io`), the Vite `base` is set to `/` in
[`vite.config.ts`](vite.config.ts). If you ever rename the repo to something else (a project site), update
`base` to `/<repo-name>/`.

## Build

```bash
npm run build   # type-check + production build to dist/
npm run preview # preview the production build locally
```
