---
trigger: glob
globs: "src/content/**, src/pages/**, PRODUCT.md"
description: "Voice and tone per audience (B2B, B2C, shared pages), Arabic rules, and what may be claimed."
---

# Copy and tone

The tone follows the audience of the work, set by `audience` in `src/content/projects.ts`.

| Where | Audience | Tone | Example |
|---|---|---|---|
| Home page, experience, contact | Recruiters for both kinds of product | **Hybrid:** plain, confident, a little warm | "I design business software and mobile apps in Arabic and English." |
| `audience: 'b2b'` (Bench HR work) | HR, SaaS and enterprise teams | **Serious:** name the task, the user and the decision. No jokes, no exclamation marks | "A table HR can act on" |
| `audience: 'b2c'` (FitZone, Rafiqi, EVO) | Consumer product teams | **Playful:** speak to the person using the app, allow a light line in headings | "Is the gym packed right now?" |

Playful applies to headings and openings. Facts, labels, buttons and research numbers stay plain in every tone. Rafiqi is about worship: warm and gentle, never jokey about religion.

## Writing

- Say what he did, for whom, and what changed on the screen. Cut "seamless", "crafting", "elevate", "cutting-edge".
- Headings state the point of the section. Avoid "The Challenge", "Overview" and "Solution".
- One idea per paragraph, three sentences at most.
- No small label above headings, and no section numbers.
- Buttons say what happens: "Download CV", not "Learn more".

## Arabic

- Write Arabic as Arabic. Do not translate word for word.
- Clear modern standard Arabic, using terms designers use. Keep product names and "UI/UX" in Latin letters.
- Western digits (2026, 75%) to match the product screens.
- No letter-spacing on Arabic text.

## Claims

- Survey numbers belong to FitZone and always mention the 140 respondents.
- "100+ companies" describes Bench HR the product, not a result of his design.
- Screens contain sample data. Never quote a review or a number from inside a mock-up as if it were real.
