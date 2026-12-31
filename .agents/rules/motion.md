---
trigger: glob
globs: "src/**/*.tsx, src/**/*.css"
description: "When motion is allowed, how to bring in a React Bits component, and performance limits."
---

# Motion

Motion here makes the work look alive. It never stands between a recruiter and the work: nothing has to be watched, waited for or discovered.

## The set in use

All of it lives in the Motion part of `src/index.css`.

| Moment | What happens |
|---|---|
| Arrival | The headline lands word by word while the hero screens settle in |
| Opening a project | Its card grows into the top image of its page (browser view transitions) |
| Whole page | Home sections are sheets (`Sheet`): each one rises over the last, native scrolling only |
| Navigation | The marker slides to the section in view |
| Scrolling | Screens assemble on their coloured stage: windows straighten up, phones fan out, survey bars fill, EVO cars drive in |
| Pointer | Phones spread, screens lift, recognition cards tilt with a glare |

Extend this set before inventing a new effect. The sheets stay the signature: do not add a second page-long effect.

## Decide first (impeccable)

Add motion only if it does one of these: shows a change of state, shows that two things are related, confirms an action, or presents a project's own screens in a way that fits its character. "It feels static" is not a reason. Fix the layout instead.

## Then pick a component (react-bits)

1. Check whether CSS alone does it. If so, stop.
2. Find one free component whose purpose matches, and copy its TypeScript and Tailwind source into `src/components/reactbits/`.
3. Keep a comment at the top with the source and licence. The licence allows use inside a website, not redistribution as a component pack.
4. Before keeping it, check: arrow keys and focus work, it behaves in RTL, it respects `prefers-reduced-motion`, and it renders on the server (`npm run build` pre-renders every page).

In use now: `CountUp` (survey numbers), `TiltedCard` (recognition cards).

Not allowed here: animated or WebGL backgrounds, cursor effects, text that types, scrambles or splits, fading text in on scroll, carousels that move by themselves.

## Limits

- Interface feedback 150 to 500ms, ease-out. The arrival sequence is the only longer one and plays once.
- Text is never animated on scroll. Only project images are.
- Content is visible without JavaScript and before any animation runs.
- Scroll effects use CSS scroll timelines and only animate `transform`, `translate`, `scale` or `rotate`. No scroll listeners.
- Do not add a second animation library. `motion` is the only one.
