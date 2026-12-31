# Abdelrahman Ghanem, UI/UX portfolio

Bilingual portfolio (English and Arabic) built with React, TypeScript, Tailwind CSS and Vite. Every page is pre-rendered to static HTML.

| | Address | Updated by |
|---|---|---|
| **Main site** | https://b0da.pages.dev/ | You, with `npm run deploy` ([steps](#publish-to-cloudflare)) |
| Copy | https://b0da-ux.github.io/portfolio/ | GitHub, on every push to `main` |

## After you pull

```sh
npm install        # packages changed in the redesign
npm run skills     # installs the design skills for Antigravity
npm run dev        # opens the site at http://localhost:5173
```

> **To do now:** `b0da.pages.dev` still shows the old site. Until you [publish to Cloudflare](#publish-to-cloudflare), shared links have no preview image and Google is pointed at the old pages.

## Who leads: the design skills

**`impeccable` is the orchestrator. The other three work for it.** You only ever call `impeccable`.

```
You
 └─ impeccable              ORCHESTRATOR: plans, delegates, reviews, signs off
     ├─ taste-skill         art direction, only for a new page or section
     ├─ taste-copywriting   wording, only when text is added or rewritten
     └─ react-bits          motion components, only for one named interaction
```

- One specialist at a time. It returns a proposal, and `impeccable` accepts, trims or rejects it.
- Specialists never call each other and never start on their own.

Start every design request in Antigravity like this:

```
/impeccable shape a case study page for a new project
/impeccable polish the FitZone page on mobile
```

Don't add more design skills to the project. If you have others installed globally (`~/.gemini/config/skills/`), turn them off here, or they will compete with the orchestrator.

### Which file says what

| File | What it holds |
|---|---|
| `AGENTS.md` | The main instructions: who leads, the workflow, rules that do not bend |
| `.agents/rules/orchestrator.md` | The same order in short, always loaded |
| `.agents/rules/copy-and-tone.md` | Serious tone for B2B, playful for B2C, hybrid for shared pages |
| `.agents/rules/motion.md` | When motion is allowed, and what is already in use |
| `.agents/rules/recruiter-review.md` | The check before a page is finished |
| `PRODUCT.md` | Facts about you and the projects. Nothing may be claimed that is not here |
| `DESIGN.md` | Colours, type, spacing, components |

`.agents/skills/` is not in Git. `npm run skills` creates it.

## Publish to Cloudflare

Once per computer, sign in to the Cloudflare account that owns the site:

```sh
npx wrangler login
npx wrangler pages project list
```

The list should show a project whose domain is `b0da.pages.dev`. If its name is not `b0da`, change the name in the `deploy` script in `package.json`.

Then, every time you want to publish:

```sh
git checkout main
git pull
npm install
npm run deploy
```

Open https://b0da.pages.dev/ and check that the new home page is there. If only a preview address such as `main.b0da.pages.dev` changed, the project's production branch is not `main`: run `npm run deploy -- --branch=<its production branch>`.

**Without the terminal:** run `npm run build`, then in Cloudflare open **Workers & Pages**, the project, **Create a new deployment**, choose **Production** and drop the `dist` folder in. This works only if the project is not connected to Git.

**If the project is connected to Git:** set the build command to `npm run build`, the output folder to `dist` and the production branch to `main`. It then publishes on every push. A project made by uploading files cannot be connected to Git later; that needs a new project ([Cloudflare docs](https://developers.cloudflare.com/pages/get-started/direct-upload/)).

If the main address ever changes, update `SITE_URL` in `src/content/site.ts`.

## Edit it

| To change | Edit |
|---|---|
| A project, or add a new one | `src/content/projects.ts` |
| Profile, experience, skills, interface text | `src/content/site.ts` |
| Colours, type, spacing | `src/index.css` and `DESIGN.md` |
| Images | Add the original to `source-assets/`, add a line to `scripts/prepare-images.mjs`, run `npm run images` |
| The CV | Replace `public/Abdelrahman_Ghanem_CV.pdf`, keeping the name |
