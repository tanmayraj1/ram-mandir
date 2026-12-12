# Ram Mandir website: Claude Code build package

Everything Claude Code needs to build the Mississauga's Ram Mandir website from the approved design.

## Contents

- `CLAUDE_CODE_PROMPT.md`: the full build brief (stack, design tokens, components, smooth scroll, scroll animations, 3D elements, routes, integrations, phases, acceptance checks).
- `content.md`: every real fact about the temple, with unknowns marked in [square brackets].
- `design/`: the approved design, one `.dc.html` file per page and component, plus `canvas.json`.
- `reference/prachite-template/`: screenshots of the template used as the visual direction (layout only; ignore its non-Hindu imagery).
- `assets/image-links.md`: links to the temple's real logo, photos and posters.
- `scripts/fetch-assets.mjs`: downloads those images into `public/images/`.

## How to start

1. Create an empty folder for the project, unzip this package into it and open the folder in Claude Code.
2. Paste the kickoff prompt below.
3. When the temple sends the mandir video, the vector logo and the missing details, drop them in and ask Claude Code to update `/content`.

## Kickoff prompt

```text
You are building the production website for Mississauga's Ram Mandir in this folder.

1. Read CLAUDE_CODE_PROMPT.md fully, then content.md, then every file in design/ (start with Main.dc.html, Header.dc.html, Footer.dc.html, PageHero.dc.html, Chakra.dc.html, Diya.dc.html). Look at reference/prachite-template/ for layout feel only.
2. Before writing code, reply with: the folder structure you will create, the list of routes mapped to design files, the motion and 3D components you will build, and any questions that block Phase 1.
3. Then build Phase 1 in the order given in section 12 of the brief. Scaffold Next.js (App Router, TypeScript, Tailwind), set up the tokens and fonts, the Lenis + GSAP ScrollTrigger provider and reduced-motion handling, run `node scripts/fetch-assets.mjs`, and build the global components and the full Home page with every animation before moving to other pages.
4. Match each page to its design file at 1440px and 390px. Keep all copy from the design and content.md. Never invent facts: unknowns stay as [placeholders] in /content.
5. After each page, run the dev server, check it in the browser at both widths with reduced motion on and off, fix issues, and commit.
6. Hindu and temple imagery only, no italic or script fonts, flat colours, WCAG AA, and the performance budget in section 2 are hard requirements.
```
