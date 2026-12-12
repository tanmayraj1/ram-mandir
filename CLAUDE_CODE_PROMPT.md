# Build brief: Mississauga's Ram Mandir website

You are a senior front-end engineer and motion designer. Build the production website for Mississauga's Ram Mandir (currently rammandir.ca) from the approved design in this folder. The result must look like the design, move smoothly, and stay fast, accessible and respectful of a Hindu place of worship.

Read this whole file, then `content.md`, then skim `design/` before writing code.

---

## 1. What is in this folder

| Path | What it is | How to use it |
| --- | --- | --- |
| `design/*.dc.html` | The approved design, one file per page or component (exported from Claude Design). | The source of truth for layout, copy, colours, spacing and interactions. Read the markup and inline styles; do not ship these files. |
| `design/canvas.json` | Index of the design: page titles and frame sizes. | Use the `title` of each board to map files to routes (section 6). |
| `reference/prachite-template/` | Screenshots of the commercial template the client chose as the visual direction. | Use for layout rhythm, card shapes, wave hero edges, hover feel. Ignore all non-Hindu imagery and copy in it (it contains church and mosque content). |
| `content.md` | Every real fact about the temple: address, schedule, classes, sites, links. | Put this in typed content files (section 9). Never invent facts beyond it. |
| `assets/image-links.md` | Links to the temple's real logo, photos and posters. | Run `node scripts/fetch-assets.mjs` to download them into `public/images/`. |
| `scripts/fetch-assets.mjs` | Downloader for the images above. | Run once at project start. |

### Reading the `.dc.html` design format

- `<x-dc>` wraps the page markup. Everything visual is in inline `style` attributes plus a short `<helmet><style>` block of shared classes.
- `<dc-import name="Header" active="Home">` means "render the Header component with prop `active`". Components: `Header`, `Footer`, `PageHero`, `Chakra`, `Diya`.
- `<sc-for list="{{items}}" as="item">` is a loop; `<sc-if value="{{flag}}">` is a conditional; `{{path}}` is a value from `renderVals()` in the `<script type="text/x-dc">` block at the bottom. That script also holds the page's interactive state (donate form, login steps, enrollment, ticket counter).
- `data-picture-slot` marks an image placeholder. Its text label says which photo belongs there. Map it to `next/image` with the downloaded asset, or a neutral placeholder if no photo exists yet.
- Text in `[SQUARE BRACKETS]` is a placeholder the temple must supply. Keep it as a clearly marked value in the content files, never as invented data.
- The `.spin`, `.flick`, `.mq`, `.rv`, `.sc` classes in the design are simple CSS stand-ins for the motion described in section 7. Replace them with the real animation system.

---

## 2. Non-negotiable rules

1. Hindu and temple imagery only: chakra, diya, kalash, lotus, Om, temple shikhara, marigold toran, bells. No imagery from any other religion or culture.
2. Typography is upright only. No italic, no cursive or script fonts, no decorative display faces beyond the ones below. `em` and `i` render upright.
3. Copy is plain, short and factual. Keep the wording in the design and `content.md`. No marketing filler, no "journey/embark/elevate", no emoji, no exclamation-heavy headlines.
4. No fabricated stats, testimonials, reviews, people, dates or prices. Anything unknown stays a bracketed placeholder in content files and shows on a dev-only "Missing content" page (section 12).
5. No gradient washes, glassmorphism or neon. Colours are flat; the only gradients allowed are inside 3D materials and the diya glow.
6. WCAG 2.2 AA: text contrast 4.5:1 (3:1 for 24px+), visible focus, 44px touch targets, keyboard access for every control, real buttons and links.
7. Every animation has a `prefers-reduced-motion` fallback: no smooth scroll, no scroll-linked motion, 3D replaced with the static SVG version, content fully visible.
8. Performance budget on a mid-range Android over 4G: LCP under 2.5s, CLS under 0.1, INP under 200ms, initial JS under 180 KB gzipped. Three.js loads lazily and never blocks first paint.

---

## 3. Tech stack

- Next.js (latest stable, App Router) with TypeScript in strict mode, deployed on Vercel in a Canadian region.
- Tailwind CSS with the tokens in section 4 defined as theme variables. Keep the design's values exact.
- `next/font` for Merriweather (400, 700), DM Sans (400, 500, 600, 700) and Tiro Devanagari Hindi (400). Self-hosted, `display: swap`.
- Smooth scroll: Lenis (`lenis` package), one instance in a client provider at the root.
- Scroll animation: GSAP with ScrollTrigger, driven by Lenis (`lenis.on('scroll', ScrollTrigger.update)` and GSAP's ticker calling `lenis.raf`). Use `gsap.context()` / `useGSAP` for cleanup.
- UI and page transitions: Framer Motion (`motion` package) for mount/unmount, accordions, tabs, the login steps and page transitions.
- 3D: three.js with React Three Fiber and `@react-three/drei`. Optional `@react-three/postprocessing` for a subtle bloom on flames only.
- Forms: React Hook Form with Zod schemas, shared between client and server actions.
- Auth for the portals: email one-time code (6 digits). Use Supabase Auth (email OTP) unless the team already has an auth provider; keep the provider behind a small `auth/` module so it can be swapped.
- Data: typed content files in `/content` for phase 1 (section 9). Supabase Postgres for portal data, enrollments, bookings and RSVPs in phase 2.
- Linting and checks: ESLint, Prettier, `tsc --noEmit`, Playwright smoke tests, Lighthouse CI.

---

## 4. Design tokens (from the design files; use exactly)

### Colours

| Token | Hex | Use |
| --- | --- | --- |
| `saffron-600` | `#D63F0B` | Primary buttons, chips' icon dot, CTA bands, active states. White text on it passes AA. |
| `saffron-700` | `#B8350A` | Button hover, active nav text. |
| `saffron-ink` | `#C2410C` | Links and orange text on white. |
| `saffron-400` | `#FF7A3D` | Decorative only: progress fill on dark, icons. Never for small text. |
| `peach-50` | `#FFF1EA` | Top bar, nav, chip background, soft cards, form panels. |
| `peach-25` | `#FFF8F4` | Alternate section background. |
| `line` | `#F1E2D9` | Card borders. |
| `forest-900` | `#14302B` | Dark hero, featured cards, portal banners. |
| `forest-700` | `#1F453E` | Chips and selected states on forest. |
| `gold-500` | `#E0A526` | Chakra, Devanagari accents, brass. |
| `ink-900` | `#181E24` | Headings. |
| `ink-700` | `#2B3138` | Body text. |
| `ink-500` | `#5B626A` | Secondary text. |
| `footer` | `#121518` | Footer background. |
| `field` | `#F5F5F6` | Input background on white. |
| `slot` | `#EAD9CE` | Image placeholder tint. |

### Type

- Headings: Merriweather 400 (page hero titles 700). H1 hero `clamp(40px, 4.4vw, 62px)` / 1.12; section H2 `clamp(32px, 3.4vw, 46px)` / 1.25; H3 19 to 28px.
- Body: DM Sans 16px / 1.6; small 13 to 14px; buttons 15px / 600.
- Devanagari (for "ॐ श्री राम जय राम" and class initials): Tiro Devanagari Hindi, with `lang="hi"`.

### Shape and spacing

- Radius: pills 999px; cards 24 to 28px; small cards 16 to 20px; service cards use an arch top: `border-radius: 999px 999px 24px 24px`.
- Container: max-width 1200px, 24px side padding. Section padding 90 to 110px top and bottom.
- Buttons: pill, 48 to 52px tall, label then a 34px white circle holding a diagonal arrow icon (`M7 17 17 7M8 7h9v9`).
- Section label chip: pill on `peach-50` with a 24px saffron circle holding a small white flame icon.
- Header logo badge: saffron tab 138 x 158 hanging over the nav, `clip-path: polygon(0 0,100% 0,100% 84%,50% 100%,0 84%)`. Put the real logo in it once downloaded (white/transparent version).

---

## 5. Global components

Build these once and reuse them. Match `design/Header.dc.html`, `Footer.dc.html`, `PageHero.dc.html`, `Chakra.dc.html`, `Diya.dc.html`.

- **TopBar**: morning and evening aarti times, address, phone, social circles (X, Facebook, Instagram, YouTube). On mobile, collapse to phone + "Next aarti" only.
- **Header**: logo badge, nav (Home, About, Worship, Live, Events, Campaigns, Courses, Services, Contact), Sign in (outline pill), Donate Now (saffron pill). Sticky after 120px scroll, with a compact state (badge shrinks to 96px, top bar slides away) animated with GSAP. Mobile: full-screen drawer on forest background with staggered links and the 3D chakra rotating behind.
- **Live pill**: red pulsing dot "Live" in the header when a stream is on (read a `isLive` flag from content or an API route; phase 1 static).
- **NextAarti chip**: computes the next aarti from the weekly schedule in `content` using America/Toronto time.
- **PageHero**: forest background, marigold toran garland along the top, two chakras (one tilted 3D, one scroll-linked), faint temple silhouette, white title and breadcrumb, white wave bottom edge.
- **Footer**: as designed, with newsletter form, contact row and charity number placeholder.
- **Shared UI**: Button (variants: primary, outline, on-dark), Chip, SectionHeading, Card, ArchCard, ProgressBar with value tooltip, Pagination, FilterChips (real filtering), Accordion (FAQ, first item open in saffron), SegmentedControl, Stepper (people count), Marquee, CTA band (saffron, rounded, chakra in corner), PictureSlot fallback.

---

## 6. Pages and routes

| Route | Design file | Notes |
| --- | --- | --- |
| `/` | `Main.dc.html` | Full home page; all sections in the design order. |
| `/about` | `About.dc.html` | Story, journey timeline, leadership. |
| `/worship/timings` | `Timings.dc.html` | Weekly schedule with today highlighted (America/Toronto), visit info, map. |
| `/live` | `LiveDarshan.dc.html` | YouTube live via lite embed, today's streams, offering card, prayer request form, video library. |
| `/events` | `Events.dc.html` | Grid and month views; filters work. |
| `/events/[slug]` | `EventDetails.dc.html` | Ticket booking with people stepper and total, sponsor tiers, volunteer link, add to calendar (.ics). |
| `/campaigns` | `Campaigns.dc.html` | Campaign cards with progress; peer fundraiser CTA. |
| `/campaigns/[slug]` | `CampaignDetails.dc.html` | One-time or 12/24/36-month pledge selector, naming tiers, donate CTA. |
| `/donate` | `Donate.dc.html` | Fund, frequency and amount selector, then hand-off to KindPath; other ways to give. |
| `/courses` | `Courses.dc.html` | Six classes, filters (children, language, music, dance, online only), how online classes work. |
| `/courses/[slug]` | `CourseDetails.dc.html` | Batches table, enrollment form (mode, student, age, email, phone), success state, Google Form fallback link. |
| `/services` | `Services.dc.html` | Pujas and sanskars, booking request form. |
| `/facilities` | `Facilities.dc.html` | Banquet hall and the five ashes sites. |
| `/programs` | `Programs.dc.html` | Youth, seniors, care, shaadi, volunteering roles. |
| `/gallery` | `Gallery.dc.html` | Albums and filterable photo grid with a lightbox. |
| `/store` | `Store.dc.html` | Product grid, cart drawer, pickup at the mandir (checkout in phase 2). |
| `/contact` | `Contact.dc.html` | Contact form (first name, last name, phone, email, message) and map. |
| `/login` | `Login.dc.html` | Portal chooser (Donations and receipts / Classes and cultural programs), sign in or create account, email code step, success step routing to the chosen portal. Respect a `?portal=donations|classes` query to preselect. |
| `/portal/donations` | `DonorPortal.dc.html` | Protected. Receipts, giving history, pledges, monthly giving, receipt address. |
| `/portal/classes` | `ClassPortal.dc.html` | Protected. Next live class with "Join on Google Meet" (enabled 15 minutes before start), my classes, timetable, cultural programs sign-up, materials, certificates. |
| `not-found` | `NotFound.dc.html` | Custom 404. |

Every page ends in a clear action (donate, book, enroll, RSVP, watch, contact).

---

## 7. Motion and smooth scroll

Write one `motion/` module with these primitives and use them everywhere. Tune to feel calm and devotional: nothing bouncy, nothing fast.

**Global settings**
- Easing: `power3.out` for entrances, `power2.inOut` for transitions, `none` for scrubbed timelines.
- Durations: 0.6 to 0.9s for reveals, 0.35s for hovers, 0.5s for page transitions.
- Lenis: `lerp: 0.09`, `smoothWheel: true`, native touch scrolling on mobile (`syncTouch: false`). Anchor links scroll through Lenis with an offset for the sticky header.

**Scroll animations (GSAP ScrollTrigger)**
1. Reveal: elements with `data-reveal` fade from `y: 40, opacity: 0`, start `top 85%`, stagger 0.08 for siblings. Runs once.
2. Headings: split H1/H2 into lines (not letters) and reveal each line with a mask (`yPercent: 100 → 0`). Re-split on resize.
3. Parallax: images marked `data-parallax` move `yPercent: -8 → 8` scrubbed inside their rounded frames.
4. Chakra scroll-spin: every chakra with `scroll` rotates with scroll progress (scrub 0.6) in addition to its idle spin.
5. Counters: the stats row (24+, 3, 6, 7) counts up from 0 when it enters.
6. Progress bars: campaign bars fill from 0 to their value with the tooltip following the fill.
7. Marquee: the saffron ticker loops continuously; its speed and direction respond to scroll velocity, easing back to base speed.
8. Home hero: on load, a timeline shows the chip, then the Devanagari line, the H1 lines, the paragraph, the buttons and the next-aarti card in sequence. On scroll the hero video scales from 1 to 0.92 and gains 28px radius, while the left panel's chakra rotates faster.
9. "How online classes work" (Courses): pin the three steps on desktop and advance them as the user scrolls; normal stacked list on mobile.
10. Events list on Home: each event row slides in from alternating sides.
11. Section backgrounds: the large faint chakras drift slowly (y and rotation) for depth.

**Interaction motion (Framer Motion or CSS)**
- Buttons: arrow circle rotates 45 degrees and the pill darkens on hover; press scales to 0.98.
- Cards: lift 4px with a soft shadow on hover; images scale 1.04 inside the frame.
- Accordion, tabs, segmented controls, login steps and enrollment success animate height and opacity.
- Page transitions: a saffron panel wipes up with a small rotating chakra in the centre, then wipes away (total about 500ms). Skip on reduced motion.
- Live pill dot pulses; diya flames flicker continuously (see section 8).

---

## 8. 3D elements (React Three Fiber)

All 3D is decorative: `aria-hidden`, no essential content inside canvases.

**Components**
1. `SudarshanChakra3D`: build the shape from the SVG paths in `design/Chakra.dc.html` (24 flame teeth, outer ring r=82, inner ring r=62, 24 dots, 12 diamond spokes, hub). Use `SVGLoader` + `ExtrudeGeometry` (depth about 6, small bevel). Material: `MeshStandardMaterial` brass (colour `#E0A526`, metalness 0.9, roughness 0.3) lit by drei `Environment` with warm `Lightformer`s (no external HDR file needed). Props: `size`, `tilt` (deg on X), `speed` (idle spin seconds per turn), `scroll` (adds scroll-linked spin), `color`, `opacity`. Add a gentle float (drei `Float`, small amplitude).
2. `Diya3D`: brass bowl from `LatheGeometry` with a pinched spout, ghee surface disc, wick, and a flame made of two layered billboard planes with a custom shader (soft teardrop, inner yellow `#FDE047`, outer orange `#F97316`, additive blending) animated with noise for flicker. A warm `PointLight` above it flickers in sync. Optional subtle bloom on the flame only.
3. `MarigoldPetals`: an `InstancedMesh` of 150 to 300 small petal shapes in saffron and marigold yellow, drifting down and rotating slowly in the home hero and festival sections. Halve the count on mobile.
4. `TempleBell` (optional, Events/Festival pages): a bell that swings once when its section enters the viewport.
5. `OmEmblem` (optional, About hero): a brass ॐ extruded from the Tiro Devanagari glyph (convert just that glyph to a typeface JSON), slowly turning.

**Where they appear**
- Home hero left panel: large tilted chakra, two small diyas and petals.
- PageHero on every inner page: tilted chakra left, scroll-linked chakra right.
- Home "Live darshan" band and Footer: large faint chakra.
- Login portal panel: diya for "Donations", chakra for "Classes"; crossfade between them when the choice changes.
- Campaign details donate panel: chakra with a diya in front.
- 404: spinning chakra behind the "404".

**Performance rules**
- Dynamically import every 3D component with `ssr: false`; render the static SVG from the design as the placeholder until it loads, and as the permanent fallback when WebGL is missing, reduced motion is on, or the device reports low memory (`navigator.deviceMemory <= 4`) or save-data.
- Pause rendering when off screen (IntersectionObserver toggling `frameloop` between `always` and `never`). Prefer one shared canvas per page with drei `View` where several 3D items are visible at once.
- Clamp DPR to `[1, 1.75]`, use `powerPreference: 'high-performance'`, dispose geometries on unmount, and keep each scene under 50 draw calls.

---

## 9. Content and data

Create typed content in `/content` from `content.md`:

- `site.ts`: name, address, phone, email, socials, charity number placeholder, KindPath URL, YouTube IDs.
- `schedule.ts`: weekly schedule exactly as in `content.md`, plus monthly items with placeholder dates. Used by TopBar, NextAarti, Timings and Home.
- `events.ts`: recurring weekly pujas (real) and festival events (dates, prices and descriptions as placeholders).
- `campaigns.ts`: Expansion Project (Building Fund), Jalaram Bapa Bhojan Sponsorship, Shoebox Raiser 2026, Sponsor an Aarti or Preeti Bhoj. Raised and goal values are placeholders.
- `courses.ts`: Baal Vihaar, Hindi, Music, Tabla, Flute, Kathak with their Google Form fallback links; fees, ages, days, times, teachers as placeholders.
- `services.ts`, `facilities.ts` (hall amenities, five ashes sites), `programs.ts`, `faqs.ts`, `gallery.ts`, `store.ts` (products are placeholders to confirm).

A placeholder is any string that starts with `[`. Write a tiny `isPlaceholder()` helper.

---

## 10. Integrations

- **Donations**: every donate button and the "Offer during this aarti" card link to the KindPath giving page in `content.md`. The on-site fund, frequency and amount selector is a guide only; it does not process payments. Label: "Secure giving by KindPath. Official tax receipt emailed automatically."
- **Donation portal data**: receipts and history come from KindPath. Build the portal UI against a `DonationsProvider` interface with a mock implementation; wire to KindPath's export or API when credentials are available. If that is not available, the portal links out to `[KINDPATH_DONOR_PORTAL_URL]`.
- **Live stream**: lite YouTube embed (load the iframe only on click) for video `sNwPTtB9eU4` and the channel `youtube.com/c/MississaugaRamMandir`.
- **Home hero video**: `<video autoplay muted loop playsinline preload="metadata" poster>` from `/public/video/mandir.mp4` and `.webm` (1080p, 20 to 40 seconds, under 6 MB). Until the temple supplies it, use a slow crossfade of the downloaded banquet hall and gallery photos. The play button opens a full-screen modal with the live stream.
- **Online classes**: each batch stores a Google Meet URL server-side. Enrolled users see it in `/portal/classes` and in their confirmation email with an `.ics` invite; the Join button is enabled from 15 minutes before start.
- **Course fees, event tickets, puja bookings**: build forms and success states; payment uses `[PAYMENT_GATEWAY_LINK]` until the temple confirms its gateway.
- **Forms**: server actions with Zod validation, honeypot and rate limit, email to `admin@rammandir.ca` (Resend or the temple's provider).
- **Existing Google Forms**: keep each class's form link as a "Prefer the current form?" fallback.

---

## 11. Accessibility and SEO

- Skip link, landmarks, one H1 per page, logical heading order, visible saffron focus ring (`outline: 2px solid #D63F0B; outline-offset: 2px`).
- Filters, segmented controls and portal choice use proper `aria-pressed` / radio semantics, as in the design.
- Images: meaningful `alt` text from the slot labels; decorative 3D and SVG are `aria-hidden`.
- `lang="hi"` on Devanagari spans.
- Metadata per page, Open Graph image (temple exterior or logo), `sitemap.xml`, `robots.txt`, JSON-LD for `HinduTemple` (address, phone, geo), `Event` for events, and `Organization`.

---

## 12. Build order and acceptance

**Phase 1 (public site)**
1. Scaffold the project, tokens, fonts, Lenis + GSAP provider, reduced-motion handling, and run `scripts/fetch-assets.mjs`.
2. Global components (section 5) and the static SVG chakra and diya.
3. Home page complete with all motion.
4. Remaining public pages in this order: Donate, Courses, Course details, Events, Event details, Campaigns, Campaign details, Timings, Live, About, Services, Facilities, Programs, Gallery, Store, Contact, 404.
5. 3D components, lazy-loaded, swapped in over the SVG fallbacks.
6. A dev-only `/_missing-content` page listing every placeholder still in `/content`.

**Phase 2 (portals and data)**
7. Email-code auth, `/login` with portal routing, protected `/portal/*`.
8. Enrollment, bookings, RSVPs and tickets stored in Supabase; confirmation emails with `.ics` and Meet links.
9. KindPath data in the donation portal.
10. Admin dashboard (separate brief): notifications, live stream toggle, campaigns, events, courses, bookings, content editing.

**Done means**
- Every page matches its design file at 1440px and works at 390px.
- Lighthouse mobile: Performance 90+, Accessibility 100, Best Practices 100, SEO 100.
- Reduced motion shows a complete, static, readable site.
- Keyboard-only users can complete donate hand-off, enrollment, ticket booking and sign-in.
- The production build fails if any `[placeholder]` remains in `/content`, unless it is listed in an `allowedPlaceholders` file approved by the temple.
