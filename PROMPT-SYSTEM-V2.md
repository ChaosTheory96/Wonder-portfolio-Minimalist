# Premium Website Prompt System V2

> Self-contained, scenario-based prompts that answer every question upfront. No back-and-forth. Paste and build.

**Works with:** Claude Code, Gemini 2.5, Mimo V2, Cursor, Copilot, Windsurf, Bolt, v0, Lovable

---

## How This System Works

Every prompt below includes the **answers to questions the AI would ask** — baked directly into the prompt. This eliminates conversation overhead.

**Before you start, fill out this Decision Sheet once:**

```
MY PROJECT:
──────────────────────────────────────
Brand Name:        [e.g., "Nexus Studio"]
Tagline:           [e.g., "Digital Experiences That Matter"]
Brand Accent:      [e.g., "#c5a880" gold]
Background:        [e.g., "#0a0a0a" near-black]
Text Color:        [e.g., "#f0efe9" warm white]
Primary Font:      [e.g., "Georgia" serif for headings]
Secondary Font:    [e.g., system sans-serif for body]
Website Type:      [e.g., agency / portfolio / SaaS / e-commerce / personal]
Sections Needed:   [e.g., hero, about, services, projects, testimonials, contact, footer]
Animation Level:   [minimal / moderate / premium]
Target Audience:   [e.g., potential clients, hiring managers]
──────────────────────────────────────
```

Then plug those values into the prompts. Each prompt shows `[PLACEHOLDERS]` where your values go.

---

## Prompt 0 — The Setup (always paste first)

This prompt tells the AI *how* to work. Paste it at the start of every new conversation.

```
You are building a premium, production-quality website. Follow these rules ALWAYS:

TECH STACK:
- Next.js 14 (App Router) + TypeScript + Tailwind CSS
- GSAP for scroll-triggered animations (always use gsap.context for cleanup)
- Lenis for smooth scroll (disable on mobile: max-width 768px)

DESIGN TOKENS (define in :root CSS):
- --bg: [YOUR BACKGROUND COLOR]
- --fg: [YOUR TEXT COLOR]
- --accent: [YOUR ACCENT COLOR]
- --accent-bg: a darker shade of accent (e.g., #141210)
- --text-primary: fg at 100% opacity
- --text-secondary: fg at 60% opacity
- --text-tertiary: fg at 40% opacity
- --text-dim: fg at 25% opacity
- --accent-solid: accent at 100%
- --accent-mid: accent at 60%
- --accent-dim: accent at 30%

TYPOGRAPHY RULES:
- ALL font sizes use clamp() — never fixed px for text
- Headings: serif font, large (clamp 2.5rem, 10vw, 8rem), tight leading (0.9), slight negative tracking
- Body: sans-serif, clamp(13px, 1.5vw, 18px), line-height 1.7, secondary opacity
- Labels/tags: sans-serif, clamp(10px, 1.2vw, 13px), uppercase, 0.25em tracking, accent color
- Create reusable CSS classes for these — .ds-heading, .ds-body, .ds-tag, .ds-card-title, .ds-card-body

RESPONSIVE RULES:
- Mobile-first: design for 375px first, then scale up
- Breakpoints: xs:375, sm:480, md:768, lg:1024, xl:1280, 2xl:1536
- Touch targets: minimum 44px for all interactive elements
- Add overflow-hidden to parent containers of oversized children
- Use min-w-0 on flex/grid children to prevent blowout
- Use word-break: break-word and hyphens: auto on text containers

ANIMATION RULES:
- Respect prefers-reduced-motion — disable ALL animations if user prefers
- Custom cursor: return null (render nothing) on touch devices (hover: none)
- Use { passive: true } on scroll and mousemove listeners
- will-change: only on actively animated elements, remove after animation
- Parallax: use GSAP scrub, not time-based
- Cards/grids: use IntersectionObserver + CSS transitions, NOT GSAP ScrollTrigger

CLEANUP RULES:
- Every GSAP useEffect must use gsap.context() and return ctx.revert()
- Every IntersectionObserver must disconnect after triggering
- No unused imports, no console.logs, no TODO comments

BUTTON STYLE:
- Liquid fill effect: ::before pseudo-element slides from translateY(101%) to 0
- Background: accent color, text inverts to bg color on hover
- Border turns accent on hover
- Use cubic-bezier(0.4, 0, 0.2, 1) for the fill transition

Do not ask me questions. Make all design decisions based on these rules. Output complete, production-ready files.
```

---

## Prompt 1 — Scaffold the Entire Project

This prompt creates every config file, directory, and base setup in one shot.

```
Scaffold a Next.js 14 project for a premium [YOUR WEBSITE TYPE] website called "[YOUR BRAND NAME]".

The website is a dark-themed, minimalist [agency/portfolio/SaaS] site with [gold/blue/emerald] accents.

CREATE THESE FILES — full content for each:

1. tailwind.config.ts:
   - Custom screens: xs:375px, sm:480px, md:768px, lg:1024px, xl:1280px, 2xl:1536px
   - Colors referencing CSS variables: background, foreground, accent, accent-bg, muted
   - Font families: sans (system stack), serif (Georgia stack), mono (code stack)
   - Safe area spacing: safe-top, safe-bottom using env()
   - Keyframes: marquee (translateX loop), fade-in, slide-up, noise

2. next.config.mjs:
   - Allow remote images from images.unsplash.com
   - TypeScript errors ignored for build

3. src/app/globals.css — the COMPLETE design system:
   - CSS variables on :root (--bg, --fg, --accent, --accent-bg, --muted, font stacks)
   - Text opacity tokens (--text-primary through --text-dim, --accent-solid through --accent-dim)
   - Full reset (margin, padding, box-sizing)
   - Body styles (color, bg, font, cursor:none, min-height:100dvh, font smoothing)
   - Touch device cursor:auto via @media (hover:none)
   - Selection color
   - Noise overlay (fixed SVG noise, 2% opacity, mix-blend-overlay, pointer-events-none)
   - Design system classes: .ds-heading, .ds-body, .ds-tag, .ds-card-title, .ds-card-body, .ds-pill, .ds-link (with underline hover), .ds-stat-num, .ds-stat-label, .ds-watermark
   - Button styles: .hero-btn and .cta-btn with liquid fill (::before translateY animation)
   - .text-stroke, .text-clamp, .hide-scrollbar, .safe-pad-top, .safe-pad-bottom
   - Section backgrounds: .section-accent (dark), .section-accent-light (subtle warm)
   - Custom scrollbar (3px, muted, accent on hover)
   - Focus-visible outline in accent
   - Reduced motion query: disable all animations at 0.01ms

4. src/app/layout.tsx:
   - Metadata: title "[BRAND NAME]", description, openGraph
   - Viewport: device-width, initial-scale 1, theme-color --bg
   - Preconnect to images.unsplash.com
   - Body wraps children in SmoothScroll provider
   - Renders CustomCursor, Preloader, noise overlay div

5. src/lib/smooth-scroll.tsx:
   - Lenis wrapper, detects mobile (768px), disables smoothWheel on mobile
   - RAF loop, cleanup on unmount

6. src/components/CustomCursor.tsx:
   - Two-layer: outer ring (40px border, mix-blend-difference) + inner dot (1.5px accent)
   - Outer lag 0.2 easing, dot follows directly
   - Scale 2.5x on hover over A, BUTTON, [data-cursor]
   - Return null on touch devices (hover:none matchMedia)
   - Passive mousemove listener

7. src/components/Preloader.tsx:
   - Full viewport overlay, inline backgroundColor (not Tailwind class)
   - Centered "[BRAND]" title in display font, subtitle below
   - Accent glow behind title
   - Progress bar at bottom, accent color
   - Progress: setInterval 40ms, increment random 2-7 + 2
   - Exit: bar scaleX 0 → title opacity 0 → container slide up (yPercent -100)
   - Dispatches window "preloader-done" custom event on complete
   - Faster progress on mobile (speed 8 vs 5)

8. src/components/MagneticButton.tsx:
   - Tracks mouse position relative to element center
   - GSAP moves outer div (0.3x) and inner span (0.15x)
   - Elastic snap-back on mouse leave
   - Returns plain div on touch devices (no GSAP overhead)

Output ALL 8 files with complete content. No stubs, no placeholders, no "add your content here."
```

---

## Prompt 2 — Navigation

```
Build the main navigation for "[BRAND NAME]" — a premium dark-themed website.

LINKS: Home, About, Projects, Services, Contact
CTA: "Let's Talk" linking to #contact

DESKTOP (lg+):
- Fixed top, full width, z-90
- Left: "[BRAND]" logo in serif font
- Center: 5 links using .ds-link class
- Right: "Let's Talk" in MagneticButton, border pill around link
- Glassmorphism on scroll: when scrollY > 50, add bg var(--bg) at 80% opacity + backdrop-blur-xl + 1px bottom border fg/5
- Transition: all 500ms

MOBILE (below lg):
- Hamburger: 3 horizontal lines (h-[1.5px] bg fg)
- Lines animate to X: top line rotate-45 + translate-y, middle opacity-0, bottom line -rotate-45 + -translate-y
- Full-screen menu overlay: z-89, bg var(--bg)
- GSAP: container yPercent -100 → 0 on open, reverse on close
- Links: each animates in with yPercent 80 → 0, staggered 0.06s
- Body overflow: hidden when menu open, restored on close

Safe area: safe-pad-top class on the nav element.

Output the complete Navigation.tsx component.
```

---

## Prompt 3 — Hero Section

```
Build a full-viewport hero section for "[BRAND NAME]".

COPY (use this exact text):
- Tag: "[YOUR TAGLINE / e.g., Digital Studio — 2026]"
- Title line 1: "[WORD 1 / e.g., Creative]"
- Title line 2: "[WORD 2 / e.g., Studio]" (text-stroke outlined style)
- Description: "[YOUR DESCRIPTION / e.g., We craft immersive digital experiences that blend minimalist aesthetics with cutting-edge animation techniques.]"
- Primary CTA: "[BUTTON TEXT / e.g., View Projects]" → #projects
- Secondary CTA: "Showreel" → #contact

BACKGROUND — pure CSS, no images:
- Base: #0a0a0a
- Orb 1: 50vw/700px radial gradient (accent at 7% opacity), top-left. CSS animation "heroDrift1": 20s cycle, translate + scale, 4 keyframes
- Orb 2: 40vw/550px radial gradient (accent at 5% opacity), bottom-right. "heroDrift2": 25s cycle
- Orb 3: 25vw/350px radial gradient (accent at 4% opacity), center. "heroDrift3": 30s cycle
- 5 particles: 2-3px accent dots at 10-20% opacity, heroFloat1/2/3 animations (12-18s)
- 2 horizontal lines at 30% and 65% height: heroLinePulse animation (8s, scaleX + opacity)
- Grain overlay: SVG noise at 2.5% opacity
- Bottom fade: h-1/4 gradient from --bg to transparent

ADD these @keyframes to globals.css:
- heroDrift1/2/3: translate + scale across 4 keyframes
- heroFloat1/2/3: translate with opacity changes across 4 keyframes
- heroLinePulse: 0% scaleX(0.8) opacity 0.3 → 50% scaleX(1) opacity 1 → 100% scaleX(0.8) opacity 0.3

LAYOUT:
- Right side (desktop only): vertical text "EST — [YEAR]" and "[CITY]" with accent line between, writing-mode: vertical-rl
- Scroll indicator: centered bottom, "Scroll" label + vertical line with bouncing accent dot

ANIMATIONS (GSAP):
- CRITICAL: All elements start at opacity: 0. Wait for "preloader-done" event.
- When event fires, run timeline:
  - Tag: opacity 1, 0.6s, t=0
  - .title-line spans: yPercent 120→0 + opacity 1, stagger 0.12, 0.9s, t=0.1
  - Divider: scaleX 0→1 + opacity 1, 0.7s, t=0.4
  - Description: opacity 1, 0.6s, t=0.5
  - CTA group: opacity 1, 0.6s, t=0.6
  - Scroll indicator: opacity 1, 0.4s, t=0.7
  - Year text: opacity 1, 0.5s, t=0.5
- Fallback: if event never fires, animate at 4s timeout
- Scroll: title fades out (scrub) starting at 20% scroll

Output Hero.tsx with full background CSS animations and GSAP timeline. Also output the keyframes to add to globals.css.
```

---

## Prompt 4 — Content Sections (About + Marquee + Awards)

```
Build 3 sections for "[BRAND NAME]" using the design system classes.

═══════════════════════════════════════
SECTION A: About (id="about")
═══════════════════════════════════════
Background: section-accent-light
Padding: py-16 sm:py-20 md:py-28 lg:py-36, px responsive

2-column grid (stack on mobile, lg:grid-cols-2):

LEFT:
- .ds-tag "[SECTION LABEL / e.g., About Us]"
- .ds-heading "We create [YOUR VALUE PROP]" — each word in .word span for GSAP reveal
- .ds-body paragraph — [YOUR ABOUT COPY / e.g., Founded in 2018, we are a collective of designers...]
- Accent divider (w-16, h-px, accent/40)
- CTA link: "[CTA TEXT / e.g., Start a conversation] →" in accent, arrow shifts right on hover

RIGHT:
- 4:5 image, overflow-hidden, rounded-sm
- Image: [UNSPLASH URL or description], loading="lazy"
- Hover: scale 1.03, 700ms
- Decorative corner borders (accent/15)
- Badge bottom-right: "[EST. YEAR]" with bg + backdrop-blur

STATS ROW (below grid):
- Top border fg/8, responsive mt
- 4 stats in 2×2 mobile / 4-col desktop
- Each: .ds-stat-num (accent) + .ds-stat-label
- Hover: number color accent → fg
- Data: [STAT 1 / e.g., 150+ Projects], [STAT 2 / e.g., 12 Awwwards], [STAT 3 / e.g., 8+ Years], [STAT 4 / e.g., 40+ Clients]

GSAP:
- Heading words: yPercent 100→0, stagger 0.06, trigger "top 75%"
- Description: y 25→0, trigger "top 80%"
- CTA: y 20→0, trigger "top 85%"
- Stats: y 30→0, stagger 0.1, trigger "top 80%"
- Image: parallax y -40, scrub 1

═══════════════════════════════════════
SECTION B: Marquee
═══════════════════════════════════════
Full width, py-12 sm:py-16 md:py-24 lg:py-28, overflow-hidden

Row 1: "[WORD 1], [WORD 2], [WORD 3], [WORD 4], [WORD 5], [WORD 6]" × 4
- .ds-heading at clamp(2rem, 7vw, 6rem), color var(--text-dim)
- Accent circle dots between words
- GSAP: xPercent -20, scrub 2

Row 2: "[WORD 7], [WORD 8], [WORD 9], [WORD 10], [WORD 11], [WORD 12]" × 4
- text-stroke style
- Bordered dots between
- GSAP: xPercent 15, scrub 2

Horizontal line at 50%: fg/4

═══════════════════════════════════════
SECTION C: Awards (Recognition)
═══════════════════════════════════════
Padding: py-16 sm:py-20 md:py-28 lg:py-36

Header: .ds-tag "Recognition" + .ds-heading "[SECTION TITLE / e.g., Awards]"

Table/list with horizontal scroll on mobile (overflow-x-auto, hide-scrollbar, min-w-[420px]):
- 12-column grid per row: year(2/1) | title(5/4) | project(0/4 hidden mobile) | org(5/3 right)
- border-b fg/6%, py responsive
- Hover: bg fg/2%, title turns accent
- GSAP: heading y 40→0, rows y 20→0 stagger 0.06

Data (customize these):
| Year | Award | Project | Org |
|------|-------|---------|-----|
| [Y1] | [A1]  | [P1]   | [O1] |
| [Y2] | [A2]  | [P2]   | [O2] |
| [Y3] | [A3]  | [P3]   | [O3] |
| [Y4] | [A4]  | [P4]   | [O4] |
| [Y5] | [A5]  | [P5]   | [O5] |
| [Y6] | [A6]  | [P6]   | [O6] |

Output all 3 components (About.tsx, Marquee.tsx, Awards.tsx) with complete content.
```

---

## Prompt 5 — Projects Portfolio

```
Build a projects/portfolio section for "[BRAND NAME]".

SECTION HEADER:
- .ds-tag "Selected Work"
- .ds-heading "Projects"
- Count badge "(N)" on desktop right

═══════════════════════════════════════
MOBILE (below md):
═══════════════════════════════════════
Vertical card stack, gap-6:
- 4:3 image, overflow-hidden, rounded-sm
- Number badge top-left (01, 02...)
- Title (.ds-card-title) + Category (.ds-card-body) + Year right-aligned

═══════════════════════════════════════
DESKTOP (md+): Horizontal scroll via GSAP pin
═══════════════════════════════════════
- Cards in flex row, each w-[420px]/[500px]/[520px] at sm/lg/xl
- Section pins at "top top"
- Cards translate x by negative totalScroll on vertical scroll
- totalScroll = (count - 1) × (cardWidth + gap)
- End: +=${totalScroll + 400}
- scrub: 1, anticipatePin: 1

CARD DESIGN:
- 4:3 image with hover scale 1.10, 700ms
- Dark overlay on hover (bg/20)
- Number badge: top-left, .ds-tag at 11px, text-secondary
- Title: .ds-card-title, hover accent color
- Category: .ds-card-body
- Year: .ds-tag at dim color, right
- Hover line: w-0 → w-full accent/30, 700ms transition

PROJECT DATA (customize):
| # | Title | Category | Year | Image |
|---|-------|----------|------|-------|
| 01 | [P1]  | [C1]    | [Y1] | unsplash photo |
| 02 | [P2]  | [C2]    | [Y2] | unsplash photo |
| 03 | [P3]  | [C3]    | [Y3] | unsplash photo |
| 04 | [P4]  | [C4]    | [Y4] | unsplash photo |
| 05 | [P5]  | [C5]    | [Y5] | unsplash photo |

GSAP: heading y 40→0, trigger "top 80%"

Output Projects.tsx with both mobile and desktop layouts.
```

---

## Prompt 6 — Services Grid (NO GSAP — CSS only)

```
Build a "What We Do" / Services section for "[BRAND NAME]".

CRITICAL CONSTRAINT: Do NOT use GSAP ScrollTrigger for this section. Use pure CSS transitions + IntersectionObserver only. GSAP pin/scrolltrigger causes glitchy card movement in grid layouts with Lenis smooth scroll.

SECTION (id="services"):
- section-accent background
- Padding: py-16 sm:py-20 md:py-28 lg:py-36

HEADER:
- .ds-tag "Capabilities"
- .ds-heading "What We Do"

CARDS — 2×2 grid on md+, single column on mobile:
- bg fg/3%, border fg/6%, rounded-sm
- Hover: bg fg/6%, border accent/20%
- Corner glow: absolute top-right, accent/3% blur 60px, opacity 0→1 on hover, 700ms
- Inner padding: p-6 sm:p-8 md:p-10 lg:p-12

CARD CONTENT:
- Top row: number (.ds-tag) + arrow circle (border fg/8, hover accent/25%)
  Arrow SVG: text-dim, hover accent + translate-x-0.5
- Title: .ds-card-title, hover accent color
- Description: .ds-card-body, text-pretty
- Tags: 3 × .ds-pill, flex-wrap, hover: border fg/12, text tertiary

INTERSECTION OBSERVER (in useEffect):
- Section observer: threshold 0.15 → sets section visible state
- Card observers: threshold 0.2 → sets per-card visible state
- CSS: transition-all duration-700 ease-out
- Hidden: opacity-0 translate-y-10
- Visible: opacity-100 translate-y-0
- Stagger: transitionDelay: index × 100ms
- Disconnect all observers after triggering

SERVICE DATA (customize):
| # | Title | Description | Tags |
|---|-------|-------------|------|
| 01 | [S1 Title] | [S1 description] | [Tag1, Tag2, Tag3] |
| 02 | [S2 Title] | [S2 description] | [Tag1, Tag2, Tag3] |
| 03 | [S3 Title] | [S3 description] | [Tag1, Tag2, Tag3] |
| 04 | [S4 Title] | [S4 description] | [Tag1, Tag2, Tag3] |

Output StackingCards.tsx with IntersectionObserver implementation.
```

---

## Prompt 7 — Testimonials + Horizontal Marquee Divider

```
Build 2 sections for "[BRAND NAME]":

═══════════════════════════════════════
SECTION A: Horizontal Marquee Divider
═══════════════════════════════════════
- section-accent background
- border-y fg/4
- py-8 sm:py-12 md:py-16 lg:py-20, overflow-hidden
- "[WORD] · [WORD] · [WORD] · [WORD] · [WORD] · " × 4
- .ds-heading at clamp(1.25rem, 4vw, 3.5rem), color var(--text-dim)
- GSAP: xPercent 0 → -50, scrub 0.5, trigger "top bottom" to "bottom top"

═══════════════════════════════════════
SECTION B: Testimonials
═══════════════════════════════════════
- section-accent-light background
- Padding: py-16 sm:py-20 md:py-28 lg:py-36

HEADER:
- .ds-tag "Testimonials"
- .ds-heading "Words" + br + "Of Trust" (text-stroke)

CARDS:
- Mobile: horizontal snap-scroll (snap-x snap-mandatory, hide-scrollbar)
  Each card: w-80vw sm:w-60vw, flex-shrink-0, snap-start
- Desktop: 3-column grid (md:grid-cols-3)

CARD:
- bg fg/3%, border fg/6%, rounded-sm
- Hover: border accent/15%
- Quote SVG icon: accent-dim color
- Quote text: .ds-body, italic, flex-grow
- Author name: .ds-card-body at primary color
- Role: .ds-tag at 10px, dim color
- min-h responsive: 240/280/300

TESTIMONIAL DATA (customize):
| Quote | Author | Role |
|-------|--------|------|
| "[Q1]" | [A1] | [R1] |
| "[Q2]" | [A2] | [R2] |
| "[Q3]" | [A3] | [R3] |

GSAP: heading y 40→0, cards y 40→0 stagger 0.12

Output both as HorizontalMarquee.tsx and Testimonials.tsx.
```

---

## Prompt 8 — Contact + Footer (final sections)

```
Build the Contact section and Footer for "[BRAND NAME]".

═══════════════════════════════════════
SECTION: Contact (id="contact")
═══════════════════════════════════════
- flex items-center justify-center, py-16 sm:py-20 md:py-28 lg:py-36
- Background: linear-gradient(180deg, var(--accent-bg) → rgba(30,25,18,1) → var(--accent-bg))

BACKGROUND EFFECTS:
- Main glow: centered circle, 50vw/700px, accent/6%, blur 100px
  GSAP: scale 1.3, scrub 1
- Secondary glow: top-right, 200px, accent/3%, blur 80px

CONTENT (centered):
- .ds-tag "Get In Touch"
- .ds-heading "Let's Create Extraordinary" — char-by-char reveal, clamp(2.5rem, 11vw, 8rem)
- .ds-body "[YOUR CTA COPY / e.g., Have a project in mind? Let's explore how we can help.]" max-w-xl
- CTA: "Start a Project →" in .cta-btn, rounded-full, MagneticButton wrapper
- Email: "[YOUR EMAIL]" in .ds-heading at clamp(1.25rem, 4.5vw, 4rem), text-secondary, hover accent
- Socials: [LINKEDIN, TWITTER, INSTAGRAM, DRIBBBLE, BEHANCE] — .ds-link class

GSAP:
- Main glow: scale 1.3, scrub 1
- Heading chars: yPercent 100→0, stagger 0.015, trigger "top 75%"
- Subtitle: y 20→0, trigger "top 80%"
- CTA: y 20→0, trigger "top 85%"
- Email: y 20→0, trigger "top 85%"

═══════════════════════════════════════
SECTION: Footer
═══════════════════════════════════════
- pt-8 sm:pt-12 md:pt-16 lg:pt-20, pb-10 sm:pb-14 md:pb-16 lg:pb-20
- safe-pad-bottom, NO overflow-hidden on footer element

SMOKE ANIMATION (absolute, pointer-events-none, aria-hidden):
- Blob 1: bottom-left, 45vw, accent opacity 0.12, blur 80-100px, smokeDrift1 18s
- Blob 2: bottom-right, 35vw, accent opacity 0.10, blur 70-90px, smokeDrift2 22s
- Blob 3: center, 55vw, accent opacity 0.08, blur 100-130px, smokeDrift3 25s
- Blob 4: top-right, 25vw, accent opacity 0.06, blur 60-80px, smokeDrift2 reverse 20s

ADD to globals.css:
@keyframes smokeDrift1 { /* 18s cycle, translate + scale + opacity 0.12-0.15 */ }
@keyframes smokeDrift2 { /* 22s cycle, translate + scale + opacity 0.10-0.13 */ }
@keyframes smokeDrift3 { /* 25s cycle, translate + scale + rotate + opacity 0.08-0.10 */ }

WATERMARK:
- "[BRAND NAME]" in .ds-watermark class, centered, overflow-hidden wrapper
- No GSAP parallax (causes clipping)

DIVIDER: fg/8%, GSAP scaleX 0→1, trigger "top 80%"

4-COLUMN GRID (2-col mobile):
- Col 1 (col-span-2 mobile): Logo + "[BRAND DESCRIPTION]"
- Col 2: Navigation links
- Col 3: Social links
- Col 4: Contact info (email, location)
- All links: .ds-link at tertiary color

BOTTOM BAR:
- border-t fg/4, flex justify-between
- Copyright: "© 2026 [BRAND]. All rights reserved."
- Links: Privacy, Terms
- All .ds-tag at 10px, dim color

Output Contact.tsx and Footer.tsx.
```

---

## Prompt 9 — Assembly + Final Polish

```
Create the main page.tsx that assembles all sections, and do a final polish pass.

1. Create src/app/page.tsx:
```
import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Marquee from "@/components/Marquee";
import Projects from "@/components/Projects";
import HorizontalMarquee from "@/components/HorizontalMarquee";
import StackingCards from "@/components/StackingCards";
import Awards from "@/components/Awards";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <Hero />
      <About />
      <Marquee />
      <Projects />
      <HorizontalMarquee />
      <StackingCards />
      <Awards />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
```

2. Review ALL components and verify:
   - Every gsap.useEffect has gsap.context() with cleanup
   - Every IntersectionObserver disconnects after use
   - Custom cursor returns null on touch
   - Preloader has inline background color (not Tailwind class dependency)
   - Hero waits for "preloader-done" event
   - No section uses GSAP ScrollTrigger pin for card grids
   - Footer has no overflow-hidden on itself
   - Footer watermark has no GSAP parallax
   - All images below fold have loading="lazy"
   - All text containers have text-clamp or word-break

3. Verify responsive at these widths:
   - 375px: nothing overflows, text readable, tap targets 44px+
   - 768px: tablet layout works, horizontal scroll disabled on projects
   - 1024px: desktop layout fully engaged
   - 1920px: content doesn't stretch, max-w container holds

Output page.tsx and any fixed component files.
```

---

## Troubleshooting Prompts

Use these when something breaks. Paste the relevant one.

### "The page is blank / won't load"
```
The page shows nothing. Check:
1. Is the preloader stuck? It should dispatch "preloader-done" and unmount.
2. Are hero elements stuck at opacity: 0? They need the preloader event to animate.
3. Is there a JavaScript error? Check the browser console.
4. Are CSS variables loading? Check if --bg and --fg are defined in :root.
5. Is Lenis crashing? Try removing the SmoothScroll wrapper temporarily.

Find the issue and fix it. Output the fixed files.
```

### "Animations are janky / stuttering"
```
Scroll animations are laggy. Fix by:
1. Replace any top/left/right/bottom CSS animations with transform: translateX/Y
2. Add { passive: true } to all addEventListener calls for scroll/mousemove
3. Ensure will-change is only on actively animated elements
4. Check if GSAP ScrollTrigger and Lenis are conflicting — try refreshing ScrollTrigger after Lenis init: ScrollTrigger.refresh()
5. Reduce animation complexity: fewer particles, shorter durations, stagger on mobile
6. In the StackingCards section, make sure we're NOT using GSAP pin — use IntersectionObserver

Output the optimized files.
```

### "Text/images overflow their containers"
```
Content is spilling out of containers. Fix by:
1. Add overflow-hidden to parent containers of large text (headings, marquee)
2. Add min-w-0 to all flex/grid children that might expand
3. Use .text-clamp class (word-break: break-word) on all text elements
4. Use clamp() for font sizes instead of fixed vw units
5. Add hide-scrollbar to horizontal scroll containers
6. Ensure images have object-fit: cover and their parent has overflow-hidden
7. Check the footer watermark — it needs overflow-hidden wrapper and text-align: center

Output the fixed components.
```

### "Preloader and hero play at the same time"
```
Hero content is visible during the loading screen. Fix:
1. Hero elements must start at opacity: 0 via gsap.set()
2. Hero must listen for "preloader-done" window event
3. Only after event fires, start the hero GSAP timeline
4. Preloader must dispatch: window.dispatchEvent(new CustomEvent("preloader-done"))
5. Preloader must have inline backgroundColor: "#0a0a0a" and z-index 9999
6. Add a 4-second setTimeout fallback for cached pages

Output both fixed components.
```

---

## Quick Reference: Prompt Count

| Website Type | Prompts | Est. Time |
|---|---|---|
| Simple landing (hero + contact) | 0, 1, 2, 3, 8, 9 | ~15 min |
| Portfolio (all sections) | 0–9 all | ~40 min |
| Agency site | 0–9 + custom sections | ~50 min |
| SaaS marketing | 0, 1, 2, 3, 4, 6, 8, 9 | ~30 min |
| E-commerce landing | 0, 1, 2, 3, 5, 7, 8, 9 | ~35 min |

---

## The Golden Rules

1. **Prompt 0 every session** — sets quality floor, prevents 80% of issues
2. **One section per prompt** — AI quality degrades with complexity
3. **Embed all answers** — don't let AI ask questions, give it everything upfront
4. **Exact values** — "clamp(2.5rem, 10vw, 8rem)" not "big heading"
5. **State constraints** — "NO GSAP pin" prevents the most common bug
6. **Output complete files** — "no stubs, no placeholders"
7. **Use guard rails** — troubleshooting prompts fix faster than restarting
