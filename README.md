# Abdelrahman Ghanem, UI/UX portfolio

Bilingual portfolio (English and Arabic) built with React, TypeScript, Tailwind CSS and Vite. Every page is pre-rendered to static HTML.

- Live: https://b0da-ux.github.io/portfolio/ and https://b0da.pages.dev/

## Run it

```sh
npm install
npm run dev
```

`npm run build` writes the site to `dist/`. Pushing to `main` deploys it to GitHub Pages.

## Edit it

| To change | Edit |
|---|---|
| A project, or add a new one | `src/content/projects.ts` |
| Profile, experience, skills, interface text | `src/content/site.ts` |
| Colours, type, spacing | `src/index.css` and `DESIGN.md` |
| Images | Add the original to `source-assets/`, add a line to `scripts/prepare-images.mjs`, run `npm run images` |
| The CV | Replace `public/Abdelrahman_Ghanem_CV.pdf`, keeping the name |

## Working with Antigravity

Run this once after cloning:

```sh
npm run skills
```

It installs the pinned design skills into `.agents/skills/`. Antigravity then reads `AGENTS.md` and `.agents/rules/` by itself.

`impeccable` is the orchestrator. It calls `taste-skill`, `taste-copywriting` and `react-bits` only when it needs them. Start a request with `/impeccable`, for example:

```
/impeccable shape a case study page for a new project
/impeccable polish the FitZone page on mobile
```

If other design skills are installed globally on your machine (`~/.gemini/config/skills/`), turn them off for this project so they don't compete.
