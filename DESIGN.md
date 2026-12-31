---
name: Abdelrahman Ghanem portfolio
description: A plain white page that lets coloured project stages do the talking.
colors:
  ink: "#131a2e"
  muted: "#4a5470"
  line: "#d9dfe9"
  surface: "#f2f5fa"
  accent: "#1d4ed8"
  accent-deep: "#1a3fae"
  background: "#ffffff"
typography:
  display:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "46px"
    fontWeight: 550
    lineHeight: 1.2
  headline:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "36px"
    fontWeight: 550
    lineHeight: 1.2
  title:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "24px"
    fontWeight: 550
    lineHeight: 1.2
  body:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 350
    lineHeight: 1.65
  small:
    fontFamily: "Readex Pro, system-ui, sans-serif"
    fontSize: "15px"
    fontWeight: 350
    lineHeight: 1.65
rounded:
  control: "10px"
  window: "12px"
  slab: "20px"
spacing:
  gutter-mobile: "16px"
  gutter: "32px"
  section: "128px"
components:
  button-primary:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.background}"
    rounded: "{rounded.control}"
    height: "48px"
    padding: "0 20px"
  button-primary-hover:
    backgroundColor: "{colors.accent-deep}"
  button-quiet:
    backgroundColor: "{colors.background}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "48px"
    padding: "0 20px"
---

# Design system

## Overview

The site is quiet so the work can be loud. Pages are white with navy text and one blue for actions. All other colour comes from the projects: each one sits on a coloured stage (`slab` in `src/content/projects.ts`).

Tokens live in `src/index.css` under `@theme`. Change them there and in this file together.

## Colors

- **Ink** for text and the contact section. **Muted** for supporting text on white only.
- **Accent** marks things you can act on: main button, focus ring, the comparison control. Never decoration.
- **Slabs** belong to projects: soft tints for light interfaces, deep tones for dark ones. A dark slab needs `onDark: true` so captions turn white.

Light theme only. The project screens are mostly light and were composed for it.

## Typography

One family, **Readex Pro**, because it covers Arabic and Latin in the same drawing. It is also the typeface of the Bench design system. Self-hosted as a variable font (160 to 700).

Hierarchy comes from size and weight. Arabic gets more line height (1.85 for body, 1.45 for headings) and never gets letter-spacing. Body text stays under about 68 characters per line.

## Layout

- Content width 1240px. Gutters 16px on phones, 32px above.
- Project cards use uneven pairs (7 and 5 columns) so the more detailed screen gets more room. The first consumer project spans the full row.
- Case studies: facts beside the introduction, then sections with the heading on one side and text on the other, then the image at full width.
- Use logical properties (`ps-`, `me-`, `start-`). Never `left` or `right`, except inside the comparison, which is always left to right.

## Elevation & Depth

Shadows appear only on project screens, to lift them off their slab. Interface elements are flat.

## Shapes

Slabs 20px, product windows 12px, controls 10px. Phone screens get a thin dark frame.

## Components

- **Comparison** (`DirectionCompare`): one screen in English and Arabic, with a segmented control and a draggable divider. The signature of the site. Used on the home page and in the Bench redesign case.
- **Project card**: the whole card is one link. On hover the screen lifts (phones spread apart) and the title is underlined.
- **Stage by audience**: business screens stand straight, consumer phones tilt a little. This is the visual half of the tone rule.
- **Rail**: a row of phones that scrolls sideways on small screens and can be focused with the keyboard.
- **Contact**: closes every page with the email, the CV, a copy button and social links.

## Do's and Don'ts

Do:

- Show the interface large enough to read.
- Put before and after together when both exist.
- Keep one primary button per view.

Don't:

- Add labels above headings, section numbers, badges or decorative icons.
- Use gradients on text, glass effects, glows or animated backgrounds.
- Fade text in on scroll. Motion belongs to the project screens (see `.agents/rules/motion.md`).
- Add a dark mode toggle, a custom cursor or an intro.
- Put essential information only inside an image.
