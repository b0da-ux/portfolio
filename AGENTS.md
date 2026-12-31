# Portfolio of Abdelrahman Ghanem

A static, bilingual (English and Arabic) portfolio. Its one job: a recruiter or hiring manager understands who he is, sees relevant work, and gets the CV or a contact link within about 30 seconds.

Read `PRODUCT.md` (facts, audience, tone) and `DESIGN.md` (visual system) before any design or copy work.

## Who is in charge

**`impeccable` is the orchestrator. `taste-skill`, `taste-copywriting` and `react-bits` work for it.** They never start on their own, call each other or overrule it. Never load several design skills side by side, and do not add others.

| Order | Skill | Role | When it runs |
|---|---|---|---|
| **Leads** | `impeccable` | **Orchestrator.** Plans, delegates, reviews and signs off | Every UI or UX request starts here |
| Specialist | `taste-skill` | Art direction | Only when impeccable needs a direction for a **new** page or section |
| Specialist | `taste-copywriting` | Wording | Only when copy is added or rewritten |
| Specialist | `react-bits` | Source of motion components | Only after impeccable names one interaction that needs motion |

If a skill folder is missing from `.agents/skills/`, run `npm run skills`.

### Workflow

1. **impeccable** reads the request, `PRODUCT.md` and `DESIGN.md`, and picks one command (`shape`, `layout`, `clarify`, `animate`, `polish`...).
2. It delegates at most one specialist at a time, with a specific question. The specialist returns a proposal, not a finished page.
3. **impeccable** accepts, trims or rejects the proposal against the rules below, then implements it.
4. **impeccable** finishes with `critique` for new pages, or `audit` for smaller changes.

### When instructions conflict

The user's request, then this file, then `PRODUCT.md`, then `DESIGN.md`, then impeccable, then the specialists. Examples already settled here:

- Taste asks for eight or more sections on a portfolio. Ignore that. Add a section only if it answers a recruiter's question.
- React Bits offers animated backgrounds and text effects. Do not use them here.
- Impeccable treats portfolios as "Experience" mode. Here the home page is **Persuade** and case studies are **Read**.

## Rules that do not bend

- **No scene to explore.** No 3D gallery, custom cursor, scroll-jacking, intro screen, or content behind a double-click. The earlier version did this and recruiters had to learn it before seeing any work.
- **Work is visible in the first viewport**, on desktop and on a phone.
- **CV and contact are one click away from every page.**
- **Every case study has its own URL.** Links are real `<a href>` elements.
- **Never invent facts:** no metrics, testimonials, clients or outcomes that are not in `PRODUCT.md`. If a result is missing, leave it out and tell the user what to supply.
- **English and Arabic ship together.** Any text change is made in both languages in the same edit.
- **Label work honestly:** live product, personal project, or design task.

## Commands

```sh
npm install
npm run dev       # http://localhost:5173, Arabic at /ar/
npm run build     # type-check, bundle, and pre-render every page to HTML
npm run preview   # serve the built site
npm run images    # rebuild public/work/ from source-assets/
npm run skills    # install the pinned design skills
npm run deploy    # build and publish the main site; only when the user asks
```

## Where things are

- `src/content/projects.ts`: every case study, in order. Adding one here creates its pages.
- `src/content/site.ts`: profile, experience, skills and interface text.
- `src/pages/`: `Home.tsx` and `CasePage.tsx`.
- `src/components/`: shared parts. `reactbits/` holds copied React Bits components.
- `source-assets/`: original slides, not deployed. `scripts/prepare-images.mjs` crops them.

The main site is https://b0da.pages.dev/ on Cloudflare Pages. It is published with `npm run deploy`, from an up-to-date `main`; the steps are in `README.md`. Pushing to `main` updates only the copy on GitHub Pages. Work on a branch and open a pull request.

## Before you say it is done

1. `npm run build` passes.
2. Check the changed page at 1440px and 375px, in English and in Arabic.
3. Tab through it: focus is visible and the order makes sense.
4. Check it with reduced motion on.
