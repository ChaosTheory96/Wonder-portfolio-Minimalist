# Awwwards-Style Cinematic Website — Complete Build Guide

> A technical reference for building scroll-driven, cinematic landing pages inspired by Awwwards-winning travel websites. This guide covers every implementation detail from project setup to final animation.

---

## Table of Contents

1. [Project Setup](#1-project-setup)
2. [Tech Stack & Dependencies](#2-tech-stack--dependencies)
3. [File Structure](#3-file-structure)
4. [Global Styles (globals.css)](#4-global-styles)
5. [Layout Configuration](#5-layout-configuration)
6. [Smooth Scrolling (Lenis)](#6-smooth-scrolling)
7. [The Preloader](#7-the-preloader)
8. [Auto-Hiding Navigation](#8-auto-hiding-navigation)
9. [Scene Architecture](#9-scene-architecture)
10. [Scene 1: Hero with Image Zoom](#10-scene-1-hero)
11. [Scene 2: Pinned Word-by-Word Text Reveal](#11-scene-2-text-reveal)
12. [Scene 3: Horizontal Scroll Gallery](#12-scene-3-horizontal-scroll)
13. [Scene 4: Split Parallax](#13-scene-4-split-parallax)
14. [Scene 5: Clip-Path Quote Reveal](#14-scene-5-quote)
15. [Scene 6: Image Gallery with Parallax](#15-scene-6-gallery)
16. [Scene 7: Testimonial Section](#16-scene-7-testimonial)
17. [Scene 8: Animated Stats Counter](#17-scene-8-stats)
18. [Scene 9: CTA Section](#18-scene-9-cta)
19. [Scene 10: Footer](#19-scene-10-footer)
20. [Transition Dividers](#20-transition-dividers)
21. [Accent Backgrounds](#21-accent-backgrounds)
22. [Responsive Design](#22-responsive-design)
23. [Additional Pages](#23-additional-pages)
24. [Common Patterns & Reusable Code](#24-common-patterns)
25. [Debugging Checklist](#25-debugging-checklist)
26. [Performance Notes](#26-performance-notes)

---

## 1. Project Setup

### Initialize Next.js with Tailwind CSS v3

```bash
# Create project
npx create-next-app@latest my-project --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --use-npm

# Navigate into project
cd my-project

# Install animation libraries
npm install gsap lenis
```

> **IMPORTANT:** Do NOT use Tailwind CSS v4 with `@tailwindcss/postcss` + TurboPack. It does not scan component files properly. Use Tailwind v3 with explicit `content` paths in `tailwind.config.js`.

### Verify Tailwind v3 Config

**tailwind.config.js:**
```js
/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {},
  },
  plugins: [],
}
```

**postcss.config.js:**
```js
module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}
```

### Clean Up Unnecessary Files

Delete:
- `postcss.config.mjs` (if exists — conflicts with postcss.config.js)
- `tailwind.config.ts` (if exists — conflicts with tailwind.config.js)
- Contents of `src/app/globals.css`
- Contents of `src/app/page.tsx`
- Contents of `src/app/layout.tsx`

---

## 2. Tech Stack & Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `next` | 16.x | Framework (App Router) |
| `react` | 19.x | UI library |
| `typescript` | 5.x | Type safety |
| `tailwindcss` | 3.x | Utility CSS (NOT v4) |
| `gsap` | 3.14+ | Animation engine |
| `lenis` | 1.3+ | Smooth scroll |

**Fonts (loaded via Google Fonts CDN in layout.tsx):**
- `Cormorant Garamond` — serif display font (300, 400, 500, italic)
- `Inter` — sans-serif body font (300, 400)

> **Never use `next/font`** for Google Fonts when using GSAP — it can cause FOUC (Flash of Unstyled Content) and conflicts with scroll-triggered animations. Use `<link>` in `<head>` instead.

---

## 3. File Structure

```
src/
├── app/
│   ├── globals.css          # Tailwind directives + custom CSS
│   ├── layout.tsx           # Root layout with fonts + SVG filters
│   ├── page.tsx             # Main page (imports Lenis + Cinematic)
│   ├── destinations/
│   │   └── page.tsx         # Destinations grid page
│   └── about/
│       └── page.tsx         # About/story page
└── components/
    ├── Preloader.tsx         # Travel-themed loading screen
    └── Cinematic.tsx         # ALL scroll-driven scenes in one file
```

> **Why one Cinematic.tsx?** All scroll scenes share GSAP ScrollTrigger context. Splitting them into separate files requires passing refs across components or duplicating ScrollTrigger setup. One file keeps all animations in a single `gsap.context()` cleanup scope.

---

## 4. Global Styles

**src/app/globals.css:**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

* { margin: 0; padding: 0; box-sizing: border-box; }

html.lenis { height: auto; }
.lenis.lenis-smooth { scroll-behavior: auto !important; }

body {
  background: #0a0908;
  color: #f5f0e8;
  font-family: "Cormorant Garamond", Georgia, serif;
  overflow-x: hidden;
}

::selection { background: #d4a853; color: #0a0908; }
::-webkit-scrollbar { width: 0; }

/* ── Noise overlay ──────────────────────── */
.noise {
  position: fixed; inset: 0; pointer-events: none; z-index: 9998; opacity: 0.03;
  background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

/* ── Preloader ──────────────────────────── */
.preloader {
  position: fixed !important;
  top: 0 !important; left: 0 !important;
  width: 100vw !important; height: 100vh !important;
  z-index: 99999 !important;
  background: #0a0908 !important;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
  will-change: transform;
}
```

> **Why `!important` on preloader?** Tailwind's base layer can reset `position` and `z-index`. The `!important` ensures the preloader always stays on top as a fixed overlay, never as a page section.

---

## 5. Layout Configuration

**src/app/layout.tsx:**

```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Wander — Discover the World",
  description: "An immersive journey through the world's most breathtaking destinations.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;1,300;1,400&family=Inter:wght@300;400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
```

> **`suppressHydrationWarning`** — Required on `<body>` because browser extensions add `fdprocessedid` attributes to form elements, causing server/client HTML mismatches.

---

## 6. Smooth Scrolling (Lenis)

This goes in the main page component, wrapping all content.

**src/app/page.tsx:**

```tsx
"use client";

import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import Cinematic from "@/components/Cinematic";
import Preloader from "@/components/Preloader";

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    // Sync Lenis with GSAP ScrollTrigger
    lenis.on("scroll", ScrollTrigger.update);

    // Use GSAP ticker for RAF loop (avoids conflicts)
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(() => {});
    };
  }, []);

  return (
    <>
      <Preloader />
      <div className="noise" />
      <Cinematic />
    </>
  );
}
```

**Key Points:**
- `gsap.ticker.add()` — Uses GSAP's requestAnimationFrame loop instead of a separate one. Prevents double-RAF.
- `gsap.ticker.lagSmoothing(0)` — Disables GSAP's lag smoothing so scroll animations stay perfectly in sync.
- `lenis.on("scroll", ScrollTrigger.update)` — Tells ScrollTrigger to recalculate whenever Lenis scrolls.
- Cleanup: `lenis.destroy()` + `gsap.ticker.remove()` — Prevents memory leaks on unmount.

---

## 7. The Preloader

**src/components/Preloader.tsx:**

```tsx
"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Preloader() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const tl = gsap.timeline();

    // Text reveal
    tl.fromTo(".preloader-line span", { y: "100%" }, {
      y: "0%", stagger: 0.08, duration: 0.6, ease: "power4.out",
    });

    // Counter 0→100
    const counterEl = el.querySelector<HTMLElement>(".preloader-count");
    if (counterEl) {
      const obj = { val: 0 };
      tl.to(obj, {
        val: 100, duration: 2, ease: "power2.inOut",
        onUpdate: () => { counterEl.textContent = Math.round(obj.val).toString(); },
      }, 0.3);
    }

    // Progress bar
    tl.to(".preloader-progress", { scaleX: 1, duration: 2, ease: "power2.inOut" }, 0.3);

    // Exit: content fades, then preloader slides up
    tl.to(".preloader-content", { opacity: 0, y: -30, duration: 0.5, ease: "power3.in" }, 2.5);
    tl.to(el, { yPercent: -100, duration: 0.9, ease: "power4.inOut" }, 2.8);

    return () => { tl.kill(); };
  }, []);

  return (
    <div ref={ref} className="preloader">
      <div className="preloader-content flex flex-col items-center">
        {/* Coordinates */}
        <div className="flex gap-8 sm:gap-12 mb-10 sm:mb-14">
          <div className="preloader-coord text-center opacity-0">
            <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-stone-600 block mb-1"
              style={{ fontFamily: '"Inter", sans-serif' }}>Lat</span>
            <span className="text-lg sm:text-xl font-light text-stone-400">36.3932° N</span>
          </div>
          <div className="w-[1px] bg-stone-800" />
          <div className="preloader-coord text-center opacity-0">
            <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-stone-600 block mb-1"
              style={{ fontFamily: '"Inter", sans-serif' }}>Long</span>
            <span className="text-lg sm:text-xl font-light text-stone-400">25.4615° E</span>
          </div>
        </div>

        {/* Counter */}
        <div className="flex items-baseline gap-2 mb-6">
          <span className="preloader-count text-[clamp(4rem,12vw,10rem)] font-light leading-none">0</span>
          <span className="text-2xl sm:text-3xl font-light text-stone-600">%</span>
        </div>

        {/* Progress */}
        <div className="w-[180px] sm:w-[220px] h-[1px] bg-stone-800 mb-8 overflow-hidden">
          <div className="preloader-progress w-full h-full bg-amber-500 origin-left" style={{ transform: "scaleX(0)" }} />
        </div>

        {/* Text */}
        <div className="text-center">
          <div className="preloader-line overflow-hidden">
            <span className="inline-block text-[10px] sm:text-[11px] tracking-[0.4em] sm:tracking-[0.5em] uppercase text-stone-600 translate-y-[100%]"
              style={{ fontFamily: '"Inter", sans-serif' }}>Preparing your journey</span>
          </div>
        </div>
      </div>
    </div>
  );
}
```

**Pattern: Counter Animation**
```js
const obj = { val: 0 };
gsap.to(obj, {
  val: 100, duration: 2, ease: "power2.inOut",
  onUpdate: () => { element.textContent = Math.round(obj.val); },
});
```

---

## 8. Auto-Hiding Navigation

The nav lives inside `Cinematic.tsx`, NOT as a separate component. This allows `mix-blend-mode: difference` to work across all sections.

### CSS (mix-blend-mode for color inversion)

```tsx
<nav
  className="site-nav fixed top-0 left-0 w-full z-[100] px-4 sm:px-6 md:px-10 py-5 sm:py-6
    flex items-center justify-between opacity-0 transition-all duration-300"
  style={{ mixBlendMode: "difference" }}
>
  <a href="/" className="text-xl font-light tracking-wider text-white">Wander.</a>
  <div className="hidden md:flex items-center gap-8">
    <a href="/destinations" className="text-[11px] tracking-[0.2em] uppercase text-white/70
      hover:text-white transition-colors duration-300"
      style={{ fontFamily: '"Inter", sans-serif' }}>Destinations</a>
    {/* ... more links */}
  </div>
  <a href="mailto:hello@wander.travel"
    className="text-[11px] tracking-[0.15em] uppercase bg-white text-black
      px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-medium
      hover:bg-amber-400 hover:text-stone-950 transition-colors duration-300"
    style={{ fontFamily: '"Inter", sans-serif' }}>Book a Trip</a>
</nav>
```

### JavaScript (scroll detection — hide on down, show on up)

```js
// Inside useEffect, BEFORE gsap.context()
let lastScroll = 0;
const nav = document.querySelector<HTMLElement>(".site-nav");

const handleScroll = () => {
  const currentScroll = window.scrollY;
  if (!nav) return;
  if (currentScroll > lastScroll && currentScroll > 100) {
    nav.style.transform = "translateY(-100%)";
    nav.style.opacity = "0";
  } else {
    nav.style.transform = "translateY(0)";
    nav.style.opacity = "1";
  }
  lastScroll = currentScroll;
};
window.addEventListener("scroll", handleScroll, { passive: true });

// Fade in after preloader
gsap.fromTo(nav, { opacity: 0 }, { opacity: 1, duration: 0.6, delay: 3.2 });

// Cleanup
return () => { window.removeEventListener("scroll", handleScroll); };
```

**Key Points:**
- `mixBlendMode: "difference"` — Automatically inverts nav colors based on background. White text on dark images, appears dark on light images.
- `passive: true` on scroll listener — Prevents scroll jank.
- Threshold `> 100` — Prevents hide/show flicker at the very top of the page.
- `transition-all duration-300` — Smooth slide-up/slide-down animation.

---

## 9. Scene Architecture

All scenes live in a single `Cinematic.tsx` component. The structure:

```tsx
export default function Cinematic() {
  const scope = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // ALL GSAP animations go inside this context
    const ctx = gsap.context(() => {

      // Scene 1 animations...
      // Scene 2 animations...
      // ... etc

    }, scope); // scope ensures cleanup targets only this component

    return () => ctx.revert(); // Kills ALL animations in one call
  }, []);

  return (
    <div ref={scope}>
      {/* All scene JSX here */}
    </div>
  );
}
```

**Why `gsap.context()`?**
- Scopes all animations to the `scope` ref
- `ctx.revert()` kills ALL animations + removes ALL ScrollTriggers in one call
- Prevents memory leaks and duplicate animations on re-render

---

## 10. Scene 1: Hero with Image Zoom

**Pattern:** Full-viewport section with `150vh` height. Image scales up as user scrolls. Title scales down and fades.

### JSX
```tsx
<section className="scene-hero relative h-[150vh] overflow-hidden">
  <div className="hero-bg sticky top-0 h-screen overflow-hidden">
    <img src="..." alt="" className="w-full h-full object-cover" />
    <div className="absolute inset-0 bg-gradient-to-b from-[#0a0908]/50 via-[#0a0908]/20 to-[#0a0908]" />
    <div className="hero-title-wrap absolute inset-0 flex flex-col items-center justify-center z-10 px-4 sm:px-6">
      <span className="text-[10px] sm:text-[11px] tracking-[0.4em] sm:tracking-[0.5em]
        uppercase text-amber-400/70 mb-6 sm:mb-8"
        style={{ fontFamily: '"Inter", sans-serif' }}>A journey awaits</span>
      <h1 className="text-[clamp(3.5rem,14vw,14rem)] font-light leading-[0.85] tracking-[-0.04em] text-center">
        Wander.
      </h1>
    </div>
  </div>
</section>
```

### GSAP Animations
```js
// Image zoom — runs as user scrolls through the 150vh section
gsap.to(".hero-bg img", {
  scale: 1.4, ease: "none",
  scrollTrigger: {
    trigger: ".scene-hero",
    start: "top top",
    end: "bottom top",
    scrub: true, // 1:1 with scroll position, no easing delay
  },
});

// Title scales down and fades
gsap.to(".hero-title-wrap", {
  scale: 0.6, opacity: 0, ease: "none",
  scrollTrigger: {
    trigger: ".scene-hero",
    start: "top top",
    end: "80% top",
    scrub: true,
  },
});
```

**Key Points:**
- `h-[150vh]` — Makes the section taller than viewport so scroll-driven animations have room to play.
- `sticky top-0 h-screen` on the inner div — Keeps the visible content fixed while the scroll happens.
- `scrub: true` — Ties animation progress directly to scroll position. `true` = immediate, no easing. A number like `0.8` = smooth easing (causes lag, avoid).
- `ease: "none"` — With `scrub: true`, easing should be "none" for 1:1 scroll response.

---

## 11. Scene 2: Pinned Word-by-Word Text Reveal

**Pattern:** Section pins (stays in place) while words light up one by one. Background parallax runs independently.

### JSX
```tsx
<section className="scene-wonder relative"
  style={{ height: "100vh", background: "radial-gradient(ellipse at 50% 50%, #1a1508 0%, #0a0908 70%)" }}>
  <div className="wonder-bg absolute inset-0 overflow-hidden">
    <img src="..." alt="" className="w-full h-full object-cover opacity-15" />
  </div>
  <div className="wonder-text relative z-10 h-full flex items-center justify-center px-4 sm:px-6">
    <p className="text-[clamp(1.4rem,4vw,4rem)] font-light leading-[1.4] text-center max-w-[850px]
      flex flex-wrap justify-center gap-x-[0.3em] sm:gap-x-[0.35em]">
      {["The", "world", "is", ...].map((w, i) => (
        <span key={i} className="wonder-word opacity-[0.06] text-stone-600">{w}</span>
      ))}
    </p>
  </div>
</section>
```

### GSAP Animations
```js
// Background parallax — INDEPENDENT, always moving with scroll
gsap.fromTo(".wonder-bg img", { y: "15%" }, {
  y: "-15%", ease: "none",
  scrollTrigger: {
    trigger: ".scene-wonder",
    start: "top bottom", // Starts when section enters viewport from bottom
    end: "bottom top",   // Ends when section leaves viewport from top
    scrub: true,
  },
});

// Pinned word reveal — separate timeline
const wonderTl = gsap.timeline({
  scrollTrigger: {
    trigger: ".scene-wonder",
    start: "top top",
    end: "+=350%", // 350% of viewport height of scroll distance
    pin: true,     // Section stays fixed while scrolling
    scrub: true,
  },
});

// Words light up across first 65% of timeline
const wonderWords = gsap.utils.toArray<HTMLElement>(".wonder-word");
const wordDur = 0.65 / wonderWords.length;
wonderWords.forEach((word, i) => {
  wonderTl.to(word, {
    opacity: 1, color: "#f5f0e8",
    duration: wordDur, ease: "none",
  }, i * wordDur); // Position: each word starts after the previous
});

// Fade out text at 78% of timeline
wonderTl.to(".wonder-text", {
  opacity: 0, y: -80,
  duration: 0.2, ease: "power2.in",
}, 0.78);
```

**Critical Fixes Applied:**
1. **Background must be SEPARATE from pinned timeline** — If you put the bg parallax inside the pinned timeline, it pauses when words are done but the section is still pinned. Use a separate ScrollTrigger with `start: "top bottom"` / `end: "bottom top"`.
2. **`scrub: true` not `scrub: 0.8`** — Numeric scrub values add easing delay, making animations feel laggy.
3. **Word timing must fit within timeline** — If 18 words at `i * 0.06` = last word starts at 1.02, but fade-out is at 0.85, the last 3 words never animate. Solution: `wordDur = 0.65 / totalWords` and spread across first 65%, hold for 13%, fade out over 20%.
4. **`end: "+=350%"`** — Must be long enough for all words + hold + fade. More = more scroll distance = more room.

---

## 12. Scene 3: Horizontal Scroll Gallery

**Pattern:** Section pins, content moves horizontally as user scrolls vertically.

### JSX
```tsx
<section className="scene-journey relative"
  style={{ height: "100vh", background: "linear-gradient(135deg, #0d0b08 0%, #0a0908 50%, #0b0e08 100%)" }}>
  <div className="sticky top-0 h-screen flex items-center overflow-hidden">
    <div className="h-track flex gap-[2vw] sm:gap-[2.5vw] pl-[5vw] sm:pl-[8vw]"
      style={{ width: "max-content" }}>
      {/* Intro card */}
      <div className="flex-shrink-0 w-[70vw] sm:w-[28vw]">...</div>
      {/* Destination cards */}
      {destinations.map((d, i) => (
        <div key={i} className="flex-shrink-0 w-[75vw] sm:w-[28vw]">...</div>
      ))}
      {/* End spacer */}
      <div className="flex-shrink-0 w-[20vw]">...</div>
    </div>
  </div>
</section>
```

### GSAP Animation
```js
const hTrack = document.querySelector<HTMLElement>(".h-track");
if (hTrack) {
  const maxScroll = hTrack.scrollWidth - window.innerWidth;
  gsap.to(hTrack, {
    x: -maxScroll, ease: "none",
    scrollTrigger: {
      trigger: ".scene-journey",
      start: "top top",
      end: `+=${maxScroll}`, // Scroll distance = content width
      pin: true,
      scrub: true,
    },
  });
}
```

**Key Points:**
- `width: "max-content"` — Makes the flex container as wide as its children.
- `overflow: hidden` on parent — Clips the horizontal content.
- `maxScroll = scrollWidth - window.innerWidth` — Total horizontal distance to scroll.
- `end: +=${maxScroll}` — Pins for exactly as long as needed to scroll through all content.
- Mobile: cards use `w-[75vw]` so they're full-width-ish on small screens.

---

## 13. Scene 4: Split Parallax

**Pattern:** Two images side by side, moving in opposite directions.

### JSX
```tsx
<section className="scene-discovery relative h-[120vh] overflow-hidden"
  style={{ background: "linear-gradient(180deg, #0a0908 0%, #111420 50%, #0a0908 100%)" }}>
  <div className="sticky top-0 h-screen flex">
    <div className="split-left absolute left-0 top-0 w-[50%] h-[130%] -top-[15%] overflow-hidden">
      <img src="..." alt="" className="w-full h-full object-cover" />
    </div>
    <div className="split-right absolute right-0 top-0 w-[50%] h-[130%] -top-[15%] overflow-hidden">
      <img src="..." alt="" className="w-full h-full object-cover" />
    </div>
    <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-amber-500/15 z-10" />
    <div className="split-center-text relative z-20 m-auto text-center opacity-0">
      <h2>Every journey <span className="italic text-amber-400">transforms</span> you.</h2>
    </div>
  </div>
</section>
```

### GSAP Animations
```js
// Left image moves UP as you scroll
gsap.fromTo(".split-left img", { y: "15%" }, {
  y: "-15%", ease: "none",
  scrollTrigger: { trigger: ".scene-discovery", start: "top bottom", end: "bottom top", scrub: true },
});

// Right image moves DOWN (opposite direction)
gsap.fromTo(".split-right img", { y: "-15%" }, {
  y: "15%", ease: "none",
  scrollTrigger: { trigger: ".scene-discovery", start: "top bottom", end: "bottom top", scrub: true },
});

// Center text appears
gsap.fromTo(".split-center-text", { opacity: 0, scale: 0.9, y: 30 }, {
  opacity: 1, scale: 1, y: 0, ease: "power3.out",
  scrollTrigger: { trigger: ".scene-discovery", start: "top 55%", end: "top 30%", scrub: true },
});
```

**Key Points:**
- `h-[130%] -top-[15%]` — Images are taller than their container so parallax movement doesn't reveal edges.
- Opposite `y` values create the split parallax effect.
- `start: "top bottom"` — Parallax starts when section enters viewport, not when it's centered.

---

## 14. Scene 5: Clip-Path Quote Reveal

**Pattern:** Image expands from a small rectangle to full size using `clip-path`.

### GSAP Animation
```js
gsap.fromTo(".wisdom-img-wrap", {
  clipPath: "inset(25% 25% 25% 25%)" // Small centered rectangle
}, {
  clipPath: "inset(0% 0% 0% 0%)" // Full image
  ease: "power3.out",
  scrollTrigger: {
    trigger: ".scene-wisdom",
    start: "top 70%",
    end: "top 20%",
    scrub: true,
  },
});
```

**`clip-path: inset()` values:** `inset(TOP RIGHT BOTTOM LEFT)` — Each value is how much to crop from that edge. `inset(25% 25% 25% 25%)` = crop 25% from all sides = show only center 50%.

---

## 15. Scene 6: Image Gallery with Parallax

**Pattern:** Grid of images that stagger in, each with its own parallax.

### GSAP Animations
```js
// Staggered entrance
gsap.utils.toArray<HTMLElement>(".collect-card").forEach((card, i) => {
  gsap.fromTo(card, { opacity: 0, y: 80, scale: 0.95 }, {
    opacity: 1, y: 0, scale: 1,
    duration: 0.8, delay: i * 0.1, ease: "power3.out",
    scrollTrigger: { trigger: card, start: "top 85%" },
  });

  // Individual parallax on each image
  const img = card.querySelector("img");
  if (img) {
    gsap.fromTo(img, { y: "8%" }, {
      y: "-8%", ease: "none",
      scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
    });
  }
});
```

---

## 16. Scene 7: Testimonial Section

Standard split layout with animated elements. No special animation pattern — just `fromTo` with ScrollTrigger.

---

## 17. Scene 8: Animated Stats Counter

**Pattern:** Numbers count from 0 to target value on scroll.

### JSX
```tsx
<div className="stat-block text-center opacity-0">
  <div className="stat-val text-[clamp(2rem,5vw,3.5rem)] font-light"
    data-target="50" data-suffix="+">0</div>
  <div className="text-[10px] tracking-[0.3em] uppercase text-stone-600 mt-2"
    style={{ fontFamily: '"Inter", sans-serif' }}>Destinations</div>
</div>
```

### GSAP Animation
```js
gsap.utils.toArray<HTMLElement>(".stat-block").forEach((el, i) => {
  const numEl = el.querySelector<HTMLElement>(".stat-val");
  if (!numEl) return;
  const target = parseInt(numEl.dataset.target || "0");
  const suffix = numEl.dataset.suffix || "";

  gsap.fromTo(el, { opacity: 0, y: 30 }, {
    opacity: 1, y: 0,
    duration: 0.6, delay: i * 0.12, ease: "power3.out",
    scrollTrigger: { trigger: el, start: "top 85%" },
    onStart: () => {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target, duration: 1.8, ease: "power2.out",
        onUpdate: () => { numEl.textContent = Math.round(obj.val) + suffix; },
      });
    },
  });
});
```

**Key Points:**
- `data-target` and `data-suffix` on the element — Avoids hardcoding values in JS.
- Counter runs via `onStart` callback — Only starts when element scrolls into view.
- `Math.round(obj.val)` — Prevents decimal display during animation.

---

## 18. Scene 9: CTA Section

**Pattern:** Animated divider line + text that slides up from below.

### Important: Overflow Fix
```tsx
<section className="scene-cta relative py-28 sm:py-40 md:py-48"
  style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(245,158,11,0.3) 0%, transparent 70%)" }}>
  {/* Do NOT put overflow-hidden on the section */}
  <div className="relative z-10 text-center px-4 sm:px-6">
    {/* Wrapper with overflow-hidden + pb-2 prevents clipping */}
    <div className="overflow-hidden pb-2">
      <div className="cta-text overflow-hidden">
        <h2>
          <span className="inline-block translate-y-[110%]">Your next story</span>
        </h2>
      </div>
    </div>
    {/* ... buttons */}
  </div>
</section>
```

> **Why `pb-2`?** The `translate-y-[110%]` moves text 110% below its container. Without bottom padding, descenders (g, p, y) get clipped when the text animates into view.

### GSAP Animation
```js
// Divider line expands from center
gsap.fromTo(".cta-band", { scaleX: 0 }, {
  scaleX: 1, ease: "power3.out",
  scrollTrigger: { trigger: ".scene-cta", start: "top 80%", end: "top 40%", scrub: true },
});

// Text lines slide up
gsap.fromTo(".cta-text span", { y: "110%" }, {
  y: "0%", stagger: 0.08, duration: 0.8, ease: "power4.out",
  scrollTrigger: { trigger: ".scene-cta", start: "top 60%" },
});
```

---

## 19. Scene 10: Footer

Standard footer with staggered link reveal + background "WANDER" watermark text.

---

## 20. Transition Dividers

Between major scenes, add chapter dividers:

```tsx
<div className="trans-1 h-[30vh] sm:h-[40vh] flex items-center justify-center opacity-0"
  style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(245,158,11,0.25) 0%, transparent 60%)" }}>
  <div className="text-center">
    <div className="w-[1px] h-12 sm:h-16 bg-gradient-to-b from-transparent via-amber-500/30 to-transparent mx-auto mb-4 sm:mb-6" />
    <span className="text-[9px] sm:text-[10px] tracking-[0.4em] sm:tracking-[0.5em] uppercase text-stone-600"
      style={{ fontFamily: '"Inter", sans-serif' }}>Chapter I — The Journey</span>
  </div>
</div>
```

### Animation
```js
gsap.fromTo(".trans-1", { opacity: 0, y: 30 }, {
  opacity: 1, y: 0, ease: "power3.out",
  scrollTrigger: { trigger: ".trans-1", start: "top 80%", end: "top 40%", scrub: true },
});
```

---

## 21. Accent Backgrounds

**Every section needs a background.** Never leave sections without one — they default to `body` background which is pure black.

### Patterns Used:

| Type | CSS Value | When to Use |
|------|-----------|-------------|
| Amber radial glow | `radial-gradient(ellipse at 50% 50%, rgba(245,158,11,0.25) 0%, transparent 60%)` | CTA, transitions, stats |
| Warm dark band | `linear-gradient(180deg, #0a0908 0%, #1a1610 40%, #1a1610 60%, #0a0908 100%)` | End/footer |
| Cool blue tint | `linear-gradient(180deg, #0a0908 0%, #111420 50%, #0a0908 100%)` | Discovery/split |
| Warm center glow | `radial-gradient(ellipse at 50% 50%, #1a1508 0%, #0a0908 70%)` | Text reveal |
| Diagonal warm | `linear-gradient(135deg, #0d0b08 0%, #0a0908 50%, #0b0e08 100%)` | Horizontal scroll |
| Warm band | `linear-gradient(180deg, #0a0908 0%, #15120a 40%, #15120a 60%, #0a0908 100%)` | Quote/wisdom |

### Opacity Guide:
- `0.05` — Barely visible (too subtle, don't use)
- `0.12` — Subtle
- `0.18` — Noticeable
- `0.25` — Visible (recommended minimum)
- `0.30` — Strong (for CTA sections)

---

## 22. Responsive Design

### Text Sizing
Always use `clamp()`:
```css
text-[clamp(3.5rem,14vw,14rem)]  /* Hero title */
text-[clamp(1.4rem,4vw,4rem)]    /* Body text */
text-[9px] sm:text-[10px]        /* Small labels */
```

### Spacing
```css
px-4 sm:px-6 md:px-10           /* Section padding */
py-20 sm:py-32                   /* Vertical padding */
gap-4 sm:gap-6                   /* Grid gaps */
```

### Grid Columns
```css
grid-cols-1 sm:grid-cols-2 md:grid-cols-3  /* Gallery grid */
w-[75vw] sm:w-[32vw] md:w-[28vw]          /* Horizontal scroll cards */
```

### Hide on Mobile
```css
hidden sm:block                  /* Desktop only */
hidden md:flex                   /* Desktop nav */
```

### Touch Considerations
- Horizontal scroll cards: `w-[75vw]` on mobile (almost full width)
- Buttons: minimum `py-3` tap target
- Form inputs: `text-base` minimum (prevents iOS zoom)

---

## 23. Additional Pages

### Page Structure (Destinations Example)

```tsx
"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export default function DestinationsPage() {
  const scope = useRef<HTMLDivElement>(null);
  const [activeRegion, setActiveRegion] = useState("All");

  useEffect(() => {
    const lenis = new Lenis({ /* same config */ });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Page-specific animations
    }, scope);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(() => {});
      ctx.revert();
    };
  }, []);

  // Re-animate when filter changes
  useEffect(() => {
    gsap.utils.toArray<HTMLElement>(".dest-grid-card").forEach((card, i) => {
      gsap.fromTo(card, { opacity: 0, y: 50 }, {
        opacity: 1, y: 0, duration: 0.6, delay: i * 0.08, ease: "power3.out",
      });
    });
  }, [activeRegion]);

  return (
    <div ref={scope}>
      {/* Nav (same as main page) */}
      {/* Hero */}
      {/* Filter buttons */}
      {/* Grid */}
      {/* Footer */}
    </div>
  );
}
```

> **Each page creates its own Lenis instance.** Lenis doesn't persist across route changes in Next.js App Router. Every page needs its own initialization.

---

## 24. Common Patterns & Reusable Code

### Pattern: Text Line Reveal (overflow + translate)
```html
<div class="overflow-hidden">
  <span class="inline-block translate-y-[110%]">Text here</span>
</div>
```
```js
gsap.fromTo(".element span", { y: "110%" }, {
  y: "0%", stagger: 0.1, duration: 0.8, ease: "power4.out",
  scrollTrigger: { trigger: ".element", start: "top 80%" },
});
```

### Pattern: Fade Up on Scroll
```js
gsap.fromTo(element, { opacity: 0, y: 40 }, {
  opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
  scrollTrigger: { trigger: element, start: "top 85%" },
});
```

### Pattern: Clip-Path Image Reveal
```js
gsap.fromTo(element, { clipPath: "inset(100% 0 0 0)" }, {
  clipPath: "inset(0% 0 0 0)", duration: 1, ease: "power4.out",
  scrollTrigger: { trigger: element, start: "top 80%" },
});
```

### Pattern: Parallax Image
```js
gsap.fromTo(img, { y: "10%" }, {
  y: "-10%", ease: "none",
  scrollTrigger: { trigger: container, start: "top bottom", end: "bottom top", scrub: true },
});
```

### Pattern: Pinned Section
```js
scrollTrigger: {
  trigger: ".section",
  start: "top top",
  end: "+=300%", // 300% of viewport height
  pin: true,
  scrub: true,
}
```

### Pattern: Counter Animation
```js
const obj = { val: 0 };
gsap.to(obj, {
  val: target, duration: 1.5, ease: "power2.out",
  onUpdate: () => { el.textContent = Math.round(obj.val) + suffix; },
});
```

---

## 25. Debugging Checklist

| Problem | Cause | Fix |
|---------|-------|-----|
| Animations don't fire | Missing `gsap.registerPlugin(ScrollTrigger)` | Add at file top |
| Animations fire but feel laggy | `scrub: 0.8` or higher | Change to `scrub: true` |
| Text doesn't finish animating | Timeline position > fade-out position | Recalculate: `wordCount * wordDuration < fadeOutPosition` |
| Images vanish mid-scroll | `opacity: 0` in animation or conflicting timelines | Remove opacity animation, use clip-path instead |
| Preloader appears as page section | Missing `.preloader` CSS or Tailwind override | Add `!important` to position/z-index |
| No accent backgrounds visible | Opacity too low (0.03-0.06) | Minimum 0.18, preferably 0.25 |
| CTA text clipped at bottom | `overflow-hidden` on section + insufficient padding | Add `pb-2` to wrapper, increase section padding |
| Hydration errors | `fdprocessedid` from browser autofill | Add `suppressHydrationWarning` to `<body>` and form elements |
| Nav doesn't hide on scroll | Scroll listener not attached | Check `window.addEventListener` in useEffect |
| Nav text invisible on some backgrounds | Missing `mixBlendMode: "difference"` | Add to nav style |
| Tailwind classes not applying (v4) | TurboPack doesn't scan components | Switch to Tailwind v3 |
| Backgrounds look identical | Only using `#0a0908` everywhere | Add gradient styles to EVERY section |

---

## 26. Performance Notes

1. **`will-change: transform`** — Only on elements that animate (preloader, parallax images). Don't apply globally.
2. **Image optimization** — Use Unsplash `?w=800&q=80` for gallery, `?w=1600&q=80` for hero. Don't load 4K images.
3. **`scrub: true` vs `scrub: 0.8`** — `true` is lighter (no easing calculation). Use numeric values only when you need smooth momentum.
4. **Cleanup** — Always use `gsap.context()` + `ctx.revert()`. Without it, animations accumulate on re-render.
5. **Passive scroll listeners** — Always `{ passive: true }` on `window.addEventListener("scroll", ...)`.
6. **One RAF loop** — Use `gsap.ticker.add()` instead of separate `requestAnimationFrame`. Prevents double-RAF.
7. **Avoid `pin: true` on mobile** — Pinned sections can cause jank on low-end devices. Consider disabling pin and using simpler animations below 768px.

---

## Quick-Start Checklist

- [ ] Next.js project created with TypeScript + Tailwind v3
- [ ] `gsap` and `lenis` installed
- [ ] `globals.css` has Tailwind directives + preloader CSS with `!important`
- [ ] `layout.tsx` loads fonts via `<link>` (not `next/font`)
- [ ] `layout.tsx` has `suppressHydrationWarning` on `<body>`
- [ ] `page.tsx` initializes Lenis with `gsap.ticker.add()`
- [ ] `Cinematic.tsx` wraps everything in `gsap.context()` with `scope` ref
- [ ] All ScrollTrigger animations use `scrub: true` (not numeric)
- [ ] Every `<section>` has an inline `style={{ background: "..." }}`
- [ ] Nav uses `mixBlendMode: "difference"` for auto color inversion
- [ ] All text uses `clamp()` for responsive sizing
- [ ] All padding uses `px-4 sm:px-6 md:px-10` pattern
- [ ] Build passes: `npm run build`
- [ ] No hydration errors in browser console
