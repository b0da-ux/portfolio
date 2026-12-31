---
trigger: glob
globs: "src/**/*.tsx, src/**/*.css"
description: "When motion is allowed, how to bring in a React Bits component, and performance limits."
---

# Motion

The site has one signature interaction: the English/Arabic comparison at the top of the home page. New motion must not compete with it.

## Decide first (impeccable)

Add motion only if it does one of these: shows a change of state, shows that two things are related, or confirms an action. "It feels static" is not a reason. Fix the layout instead.

## Then pick a component (react-bits)

1. Check whether CSS alone does it. If so, stop.
2. Find one free component whose purpose matches, and copy its TypeScript and Tailwind source into `src/components/reactbits/`.
3. Keep a comment at the top with the source and licence. The licence allows use inside a website, not redistribution as a component pack.
4. Before keeping it, check: arrow keys and focus work, it behaves in RTL, it respects `prefers-reduced-motion`, and it renders on the server (`npm run build` pre-renders every page).

In use now: `RubberSegment` (language switch on the comparison).

Not allowed here: animated or WebGL backgrounds, cursor effects, text that types, scrambles or splits, scroll-triggered fades on every section, carousels that move by themselves.

## Limits

- 150 to 500ms, ease-out. No bounce on content.
- Content is visible without JavaScript and before any animation runs.
- Do not add a second animation library. `motion` is the only one.
