You are continuing the production build of Mississauga's Ram Mandir website in this folder (git branch `phase-1`).

Read first, in this order: CLAUDE_CODE_PROMPT.md (the brief; hard rules in section 2, build order in section 12), content.md, then the design file for each page before you build it (design/*.dc.html). Skim the existing code before writing new code: reuse it, do not rebuild it.

## Already done (committed on `phase-1`)
- Scaffold: Next.js 16.5 App Router, React 19, TypeScript 6 strict, Tailwind 4 (tokens in app/globals.css @theme), pnpm, fonts via next/font (Merriweather, DM Sans, Tiro Devanagari Hindi).
- Motion: motion/engine.ts (Lenis + GSAP ScrollTrigger + SplitText, loaded after hydration). Pages stay server components and mark elements with data attributes: data-reveal, data-split (H1/H2 line mask), data-parallax, data-chakra-scroll, data-drift, data-count, data-progress, data-marquee, data-slide="left|right", data-hero-media, data-hero-chakra, data-pin-steps + data-step (pinned steps for the Courses "How online classes work" section; the engine supports it, untested). motion/MotionProvider.tsx re-runs the engine on route change; motion/PageTransition.tsx is the saffron wipe. Reduced motion: no Lenis, nothing hidden.
- Framer Motion (`motion` package) is NOT in the initial bundle. Use it only inside components loaded on demand (next/dynamic) and wrap them in motion/LazyScope.tsx. Visible-on-load interactions (accordion, filters, segmented controls) use CSS transitions.
- Global: components/layout (TopBar, Header with compact badge + lazy MobileDrawer, NextAarti in America/Toronto, Footer, NewsletterForm, PageHero with title/crumb/parent props), components/symbols (Chakra, ChakraMark, Diya, Decor: Toran, TempleSilhouette, WaveEdge, TempleEmblem; Icons), components/ui (ButtonLink with variants primary/outline/on-dark/white, Chip, SectionHeading, PictureSlot (real image or labelled slot), ProgressBar, Accordion, FilterChips, SegmentedControl, Marquee, CtaBand).
- Content: content/*.ts typed from content.md (site, schedule, courses, events, campaigns, faqs, gallery, donate, placeholder.ts with isPlaceholder). Unknown facts stay as "[PLACEHOLDER]" strings. scripts/check-placeholders.mjs (`pnpm placeholders`) lists them; it blocks only Vercel production builds or CHECK_PLACEHOLDERS=strict.
- Pages done: `/` (Home, all sections) and `/donate`.
- Images: public/images/* (downloaded by scripts/fetch-assets.mjs). The logos have no transparency, so the header badge keeps the drawn emblem. No exterior, bhojan, volunteer or most gallery photos exist yet: use PictureSlot with the design's label.
- Tests: Playwright with system Chrome (`pnpm test`, dev server on port 3100). tests/routes.ts lists routes, and tests/pages.spec.ts runs on every listed route: one h1, skip link, no horizontal overflow, nothing hidden under reduced motion. Add each new route there, plus a spec for its interactions.
- Budget check: `pnpm build && pnpm start --port 3200`, then `pnpm size http://localhost:3200 /route` (initial JS gz, budget 180 KB; Home is 153 KB).

## Gotchas learned
- Tailwind class conflicts: never pass a bg-/border- class through cn() when the base string already has one (bg-white beat bg-forest-900 on the Donate "Pledge" card). Split the base classes instead.
- In the browser pane, the first screenshot after navigate can show a stale blank hero. Re-screenshot or check computed styles before debugging. The pane can't emulate reduced motion: use the Playwright suite.
- `ol`/`ul` children must be `li` (breadcrumb chevrons sit inside the li).
- Header nav collapses to the drawer below 1360px (`nav:` breakpoint).
- Commit after each page on `phase-1`, ending the message with: Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>. Do not push.

## Next steps (brief section 12, Phase 1)
1. Run `pnpm test` and confirm the Donate tests pass (tests/donate.spec.ts, tests/pages.spec.ts were just added), fix anything failing, and commit if there is anything uncommitted.
2. Build the remaining public pages in this order, each matched to its design at 1440px and 390px:
   Courses (filters children/language/music/dance/online only that really filter; pinned "How online classes work" on desktop), Course details `/courses/[slug]` (batches table, enrollment form with mode/student/age/email/phone + success state, Google Form fallback link), Events (grid and month views, working filters), Event details `/events/[slug]` (ticket stepper with total, sponsor tiers, volunteer link, .ics download), Campaigns, Campaign details `/campaigns/[slug]` (one-time or 12/24/36-month pledge selector, naming tiers), Timings `/worship/timings` (today highlighted in America/Toronto, visit info, map slot), Live `/live` (lite YouTube embed loaded on click, today's streams, offering card linking to KindPath, prayer request form, video library), About, Services (pujas, sanskars, booking request form, `#sponsor` anchor used by Donate), Facilities (hall amenities, five ashes sites with `#ashes` anchor), Programs, Gallery (albums, filterable grid, lightbox), Store (product grid, cart drawer, pickup), Contact (form + map), custom 404 (app/not-found.tsx).
   For each page: put copy in /content (no invented facts), use PageHero, end with a clear action, add metadata, add the route to app/sitemap.ts and tests/routes.ts, run the dev server and check it in the browser at both widths, run `pnpm test`, `pnpm exec tsc --noEmit`, `pnpm lint`, then commit.
   Forms in Phase 1: React Hook Form + Zod with a client success state; server actions that email admin@rammandir.ca come later (note it in the code).
3. Then the 3D components (brief section 8: SudarshanChakra3D from components/symbols/chakra-paths.ts, Diya3D, MarigoldPetals), lazy-loaded over the SVG fallbacks, never in the initial bundle, with the SVG kept for reduced motion, missing WebGL, low memory or save-data.
4. Then the dev-only `/_missing-content` page (folder app/%5Fmissing-content) listing every placeholder.

Hard rules: Hindu and temple imagery only, no italic or script fonts, flat colours, WCAG 2.2 AA (44px targets, visible focus, real buttons and links), reduced-motion fallbacks, and the performance budget.
