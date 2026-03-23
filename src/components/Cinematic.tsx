"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const destinations = [
  { name: "Santorini", country: "Greece", img: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff" },
  { name: "Kyoto", country: "Japan", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e" },
  { name: "Patagonia", country: "Argentina", img: "https://images.unsplash.com/photo-1531761535209-180857e963b9" },
  { name: "Marrakech", country: "Morocco", img: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43" },
  { name: "Iceland", country: "Nordic", img: "https://images.unsplash.com/photo-1476610182048-b716b8518aae" },
];

export default function Cinematic() {
  const scope = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // ═══════════════════════════════════════
    // NAV: Hide on scroll down, show on scroll up
    // ═══════════════════════════════════════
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

    // Fade in nav after preloader
    gsap.fromTo(nav, { opacity: 0 }, { opacity: 1, duration: 0.6, delay: 3.2 });

    const ctx = gsap.context(() => {

      // ═══════════════════════════════════════
      // SCENE 1: OPENING — The Call
      // ═══════════════════════════════════════
      gsap.to(".hero-bg img", {
        scale: 1.4, ease: "none",
        scrollTrigger: { trigger: ".scene-hero", start: "top top", end: "bottom top", scrub: true },
      });
      gsap.to(".hero-title-wrap", {
        scale: 0.6, opacity: 0, ease: "none",
        scrollTrigger: { trigger: ".scene-hero", start: "top top", end: "80% top", scrub: true },
      });
      gsap.fromTo(".hero-scroll-hint", { opacity: 0 }, { opacity: 1, duration: 1.2, delay: 1, ease: "power2.out" });

      // ═══════════════════════════════════════
      // SCENE 2: THE WONDER — Words + continuous bg
      // ═══════════════════════════════════════
      // Background parallax — INDEPENDENT of the pinned timeline, always moving
      gsap.fromTo(".wonder-bg img", { y: "15%" }, {
        y: "-15%", ease: "none",
        scrollTrigger: { trigger: ".scene-wonder", start: "top bottom", end: "bottom top", scrub: true },
      });

      // Pinned word reveal
      const wonderTl = gsap.timeline({
        scrollTrigger: { trigger: ".scene-wonder", start: "top top", end: "+=350%", pin: true, scrub: true },
      });
      const wonderWords = gsap.utils.toArray<HTMLElement>(".wonder-word");
      const wordDur = 0.65 / wonderWords.length;
      wonderWords.forEach((word, i) => {
        wonderTl.to(word, { opacity: 1, color: "#f5f0e8", duration: wordDur, ease: "none" }, i * wordDur);
      });
      wonderTl.to(".wonder-text", { opacity: 0, y: -80, duration: 0.2, ease: "power2.in" }, 0.78);

      // ═══════════════════════════════════════
      // TRANSITION 1
      // ═══════════════════════════════════════
      gsap.fromTo(".trans-1", { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, ease: "power3.out",
        scrollTrigger: { trigger: ".trans-1", start: "top 80%", end: "top 40%", scrub: true },
      });

      // ═══════════════════════════════════════
      // SCENE 3: THE JOURNEY — Horizontal scroll
      // ═══════════════════════════════════════
      const hTrack = document.querySelector<HTMLElement>(".h-track");
      if (hTrack) {
        const maxScroll = hTrack.scrollWidth - window.innerWidth;
        gsap.to(hTrack, {
          x: -maxScroll, ease: "none",
          scrollTrigger: { trigger: ".scene-journey", start: "top top", end: `+=${maxScroll}`, pin: true, scrub: true },
        });
      }

      // ═══════════════════════════════════════
      // TRANSITION 2
      // ═══════════════════════════════════════
      gsap.fromTo(".trans-2", { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, ease: "power3.out",
        scrollTrigger: { trigger: ".trans-2", start: "top 80%", end: "top 40%", scrub: true },
      });

      // ═══════════════════════════════════════
      // SCENE 4: THE DISCOVERY — Split parallax
      // ═══════════════════════════════════════
      gsap.fromTo(".split-left img", { y: "15%" }, {
        y: "-15%", ease: "none",
        scrollTrigger: { trigger: ".scene-discovery", start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.fromTo(".split-right img", { y: "-15%" }, {
        y: "15%", ease: "none",
        scrollTrigger: { trigger: ".scene-discovery", start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.fromTo(".split-center-text", { opacity: 0, scale: 0.9, y: 30 }, {
        opacity: 1, scale: 1, y: 0, ease: "power3.out",
        scrollTrigger: { trigger: ".scene-discovery", start: "top 55%", end: "top 30%", scrub: true },
      });
      gsap.fromTo(".split-label", { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, stagger: 0.15, ease: "power3.out",
        scrollTrigger: { trigger: ".scene-discovery", start: "top 50%", end: "top 30%", scrub: true },
      });

      // ═══════════════════════════════════════
      // SCENE 5: THE WISDOM — Quote
      // ═══════════════════════════════════════
      gsap.fromTo(".wisdom-img-wrap", { clipPath: "inset(25% 25% 25% 25%)" }, {
        clipPath: "inset(0% 0% 0% 0%)", ease: "power3.out",
        scrollTrigger: { trigger: ".scene-wisdom", start: "top 70%", end: "top 20%", scrub: true },
      });
      gsap.fromTo(".wisdom-quote", { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, ease: "power3.out",
        scrollTrigger: { trigger: ".scene-wisdom", start: "top 40%", end: "top 15%", scrub: true },
      });
      gsap.fromTo(".wisdom-img-wrap img", { y: "8%" }, {
        y: "-8%", ease: "none",
        scrollTrigger: { trigger: ".scene-wisdom", start: "top bottom", end: "bottom top", scrub: true },
      });

      // ═══════════════════════════════════════
      // SCENE 6: THE COLLECTION — Enhanced gallery
      // ═══════════════════════════════════════
      gsap.fromTo(".collect-heading span", { y: "110%" }, {
        y: "0%", stagger: 0.1, duration: 0.8, ease: "power4.out",
        scrollTrigger: { trigger: ".collect-heading", start: "top 80%" },
      });
      gsap.utils.toArray<HTMLElement>(".collect-card").forEach((card, i) => {
        gsap.fromTo(card, { opacity: 0, y: 80, scale: 0.95 }, {
          opacity: 1, y: 0, scale: 1, duration: 0.8, delay: i * 0.1, ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 85%" },
        });
        // Parallax on images
        const img = card.querySelector("img");
        if (img) {
          gsap.fromTo(img, { y: "8%" }, {
            y: "-8%", ease: "none",
            scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: true },
          });
        }
      });

      // ═══════════════════════════════════════
      // SCENE 7: THE TESTIMONIAL — Enhanced
      // ═══════════════════════════════════════
      gsap.fromTo(".testi-card", { opacity: 0, y: 50, scale: 0.95 }, {
        opacity: 1, y: 0, scale: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".scene-testi", start: "top 70%", end: "top 40%", scrub: true },
      });
      gsap.fromTo(".testi-img", { clipPath: "inset(0 100% 0 0)" }, {
        clipPath: "inset(0 0% 0 0)", duration: 1, ease: "power4.out",
        scrollTrigger: { trigger: ".scene-testi", start: "top 70%" },
      });

      // ═══════════════════════════════════════
      // SCENE 8: THE NUMBERS — Enhanced with dividers
      // ═══════════════════════════════════════
      gsap.utils.toArray<HTMLElement>(".stat-block").forEach((el, i) => {
        const numEl = el.querySelector<HTMLElement>(".stat-val");
        if (!numEl) return;
        const target = parseInt(numEl.dataset.target || "0");
        const suffix = numEl.dataset.suffix || "";
        gsap.fromTo(el, { opacity: 0, y: 30 }, {
          opacity: 1, y: 0, duration: 0.6, delay: i * 0.12, ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
          onStart: () => {
            const obj = { val: 0 };
            gsap.to(obj, { val: target, duration: 1.8, ease: "power2.out", onUpdate: () => { numEl.textContent = Math.round(obj.val) + suffix; } });
          },
        });
      });
      // Stat dividers
      gsap.fromTo(".stat-divider", { scaleY: 0 }, {
        scaleY: 1, stagger: 0.1, duration: 0.6, ease: "power3.out",
        scrollTrigger: { trigger: ".scene-stats", start: "top 70%" },
      });

      // ═══════════════════════════════════════
      // SCENE 9: CTA BAND — Enhanced
      // ═══════════════════════════════════════
      gsap.fromTo(".cta-band", { scaleX: 0 }, {
        scaleX: 1, ease: "power3.out",
        scrollTrigger: { trigger: ".scene-cta", start: "top 80%", end: "top 40%", scrub: true },
      });
      gsap.fromTo(".cta-text span", { y: "110%" }, {
        y: "0%", stagger: 0.08, duration: 0.8, ease: "power4.out",
        scrollTrigger: { trigger: ".scene-cta", start: "top 60%" },
      });

      // ═══════════════════════════════════════
      // SCENE 10: THE END — Enhanced footer
      // ═══════════════════════════════════════
      gsap.fromTo(".end-line span", { y: "110%" }, {
        y: "0%", stagger: 0.1, duration: 0.9, ease: "power4.out",
        scrollTrigger: { trigger: ".scene-end", start: "top 65%" },
      });
      gsap.fromTo(".end-detail", { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, stagger: 0.08, duration: 0.6, ease: "power3.out",
        scrollTrigger: { trigger: ".scene-end", start: "top 50%" },
      });
      gsap.fromTo(".end-big-bg", { y: 0 }, {
        y: -60, ease: "none",
        scrollTrigger: { trigger: ".scene-end", start: "top bottom", end: "bottom bottom", scrub: true },
      });
      // Footer links stagger
      gsap.fromTo(".footer-col", { opacity: 0, y: 20 }, {
        opacity: 1, y: 0, stagger: 0.1, duration: 0.6, ease: "power3.out",
        scrollTrigger: { trigger: ".footer-grid", start: "top 85%" },
      });

    }, scope);

    return () => { ctx.revert(); window.removeEventListener("scroll", handleScroll); };
  }, []);

  return (
    <div ref={scope}>

      {/* Skip to content */}
      <a href="#main-content" className="skip-link">Skip to content</a>

      {/* ── NAV — Auto-hiding, mix-blend-mode inversion ── */}
      <nav aria-label="Main navigation" className="site-nav fixed top-0 left-0 w-full z-[100] px-4 sm:px-6 md:px-10 py-5 sm:py-6 flex items-center justify-between opacity-0 transition-all duration-300" style={{ mixBlendMode: "difference" }}>
        <a href="/" className="text-xl font-light tracking-wider text-white" aria-label="Wander home">Wander.</a>
        <div className="hidden md:flex items-center gap-8">
          <a href="/destinations" className="text-[11px] tracking-[0.2em] uppercase text-white/70 hover:text-white transition-colors duration-300" style={{ fontFamily: '"Inter", sans-serif' }}>Destinations</a>
          <a href="/about" className="text-[11px] tracking-[0.2em] uppercase text-white/70 hover:text-white transition-colors duration-300" style={{ fontFamily: '"Inter", sans-serif' }}>About</a>
        </div>
        <a href="mailto:hello@wander.travel" className="hidden md:inline-flex text-[11px] tracking-[0.15em] uppercase bg-white text-black px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-medium hover:bg-amber-400 hover:text-stone-950 transition-colors duration-300" style={{ fontFamily: '"Inter", sans-serif' }}>Book a Trip</a>
        {/* Mobile hamburger */}
        <button className="md:hidden relative w-8 h-8 flex flex-col justify-center items-center gap-1.5 text-white" onClick={() => document.querySelector(".mobile-menu")?.classList.toggle("open")} aria-label="Toggle menu">
          <span className="w-5 h-[1px] bg-current" />
          <span className="w-5 h-[1px] bg-current" />
        </button>
      </nav>

      {/* Mobile menu overlay */}
      <div className="mobile-menu" role="dialog" aria-label="Mobile navigation">
        <a href="/destinations" className="text-2xl font-light text-white hover:text-amber-400 transition-colors" onClick={() => document.querySelector(".mobile-menu")?.classList.remove("open")}>Destinations</a>
        <a href="/about" className="text-2xl font-light text-white hover:text-amber-400 transition-colors" onClick={() => document.querySelector(".mobile-menu")?.classList.remove("open")}>About</a>
        <a href="mailto:hello@wander.travel" className="text-sm bg-amber-500 text-stone-950 px-6 py-3 rounded-full font-medium mt-4" style={{ fontFamily: '"Inter", sans-serif' }}>Book a Trip</a>
        <button className="absolute top-6 right-6 text-white/50 hover:text-white text-2xl" onClick={() => document.querySelector(".mobile-menu")?.classList.remove("open")} aria-label="Close menu">×</button>
      </div>

      {/* ── SCENE 1: OPENING — The Call ────────── */}
      <section id="main-content" className="scene-hero relative h-[150vh] overflow-hidden">
        <div className="hero-bg sticky top-0 h-screen overflow-hidden">
          <Image src="https://images.unsplash.com/photo-1506929562872-bb421503ef21" alt="Tropical beach with turquoise water at sunset" fill priority sizes="100vw" quality={75} className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#0a0908]/50 via-[#0a0908]/20 to-[#0a0908]" />
          <div className="hero-title-wrap absolute inset-0 flex flex-col items-center justify-center z-10 px-4 sm:px-6">
            <span className="text-[10px] sm:text-[11px] tracking-[0.4em] sm:tracking-[0.5em] uppercase text-amber-400/70 mb-6 sm:mb-8" style={{ fontFamily: '"Inter", sans-serif' }}>A journey awaits</span>
            <h1 className="text-[clamp(3.5rem,14vw,14rem)] font-light leading-[0.85] tracking-[-0.04em] text-center">
              Wander.
            </h1>
            <p className="text-stone-400 text-sm sm:text-base mt-6 sm:mt-8 font-light italic max-w-[400px] text-center leading-relaxed px-4">
              Curated journeys to the world's most breathtaking destinations
            </p>
          </div>
          <div className="hero-scroll-hint absolute bottom-8 sm:bottom-12 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-3 opacity-0">
            <span className="text-[9px] sm:text-[10px] tracking-[0.3em] sm:tracking-[0.4em] uppercase text-stone-500" style={{ fontFamily: '"Inter", sans-serif' }}>Scroll to explore</span>
            <div className="w-[1px] h-10 sm:h-12 bg-gradient-to-b from-amber-500/50 to-transparent" />
          </div>
        </div>
      </section>

      {/* ── SCENE 2: THE WONDER ────────────────── */}
      <section className="scene-wonder relative" style={{ height: "100vh", background: "radial-gradient(ellipse at 50% 50%, #1a1508 0%, #0a0908 70%)" }}>
        <div className="wonder-bg absolute inset-0 overflow-hidden">
          <Image src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1" alt="Mountain lake with reflections" fill sizes="100vw" quality={60} className="object-cover opacity-15" />
        </div>
        <div className="wonder-text relative z-10 h-full flex items-center justify-center px-4 sm:px-6">
          <p className="text-[clamp(1.4rem,4vw,4rem)] font-light leading-[1.4] text-center max-w-[850px] flex flex-wrap justify-center gap-x-[0.3em] sm:gap-x-[0.35em]">
            {["The", "world", "is", "not", "in", "your", "books", "or", "maps.", "It's", "out", "there,", "waiting", "for", "you", "to", "discover", "it."].map((w, i) => (
              <span key={i} className="wonder-word opacity-[0.06] text-stone-600">{w}</span>
            ))}
          </p>
        </div>
      </section>

      {/* ── TRANSITION 1 ───────────────────────── */}
      <div className="trans-1 h-[30vh] sm:h-[40vh] flex items-center justify-center opacity-0" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(245,158,11,0.25) 0%, transparent 60%)" }}>
        <div className="text-center">
          <div className="w-[1px] h-12 sm:h-16 bg-gradient-to-b from-transparent via-amber-500/30 to-transparent mx-auto mb-4 sm:mb-6" />
          <span className="text-[9px] sm:text-[10px] tracking-[0.4em] sm:tracking-[0.5em] uppercase text-stone-600" style={{ fontFamily: '"Inter", sans-serif' }}>Chapter I — The Journey</span>
        </div>
      </div>

      {/* ── SCENE 3: THE JOURNEY — Horizontal ──── */}
      <section className="scene-journey relative" style={{ height: "100vh", background: "linear-gradient(135deg, #0d0b08 0%, #0a0908 50%, #0b0e08 100%)" }}>
        <div className="sticky top-0 h-screen flex items-center overflow-hidden">
          <div className="h-track flex gap-[2vw] sm:gap-[2.5vw] pl-[5vw] sm:pl-[8vw] pr-[3vw] sm:pr-[4vw]" style={{ width: "max-content" }}>
            <div className="flex-shrink-0 w-[70vw] sm:w-[28vw] flex flex-col justify-center pr-4 sm:pr-8">
              <span className="text-[10px] tracking-[0.3em] sm:tracking-[0.4em] uppercase text-amber-500 mb-3 sm:mb-4" style={{ fontFamily: '"Inter", sans-serif' }}>Destinations</span>
              <h2 className="text-[clamp(1.8rem,3.5vw,4rem)] font-light leading-[1.1] mb-3 sm:mb-4">Where will<br />you go next?</h2>
              <p className="text-xs sm:text-sm text-stone-500 leading-relaxed hidden sm:block" style={{ fontFamily: '"Inter", sans-serif' }}>
                From ancient temples to pristine beaches, every destination has a story waiting for you.
              </p>
            </div>
            {destinations.map((d, i) => (
              <div key={i} className="flex-shrink-0 w-[75vw] sm:w-[32vw] md:w-[28vw] group cursor-pointer">
                <div className="relative overflow-hidden aspect-[3/4] rounded-lg sm:rounded-xl">
                  <Image src={d.img} alt={d.name} fill sizes="33vw" quality={75} className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908]/70 via-[#0a0908]/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 md:p-8">
                    <span className="text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-stone-400 block mb-1" style={{ fontFamily: '"Inter", sans-serif' }}>{d.country}</span>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-light group-hover:text-amber-400 transition-colors duration-300">{d.name}</h3>
                  </div>
                </div>
              </div>
            ))}
            <div className="flex-shrink-0 w-[40vw] sm:w-[20vw] flex items-center justify-center">
              <div className="text-center">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-stone-800 flex items-center justify-center mx-auto mb-3 hover:border-amber-500/50 transition-colors duration-300">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5 text-stone-600" viewBox="0 0 16 16" fill="none"><path d="M8 3V13M3 8H13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/></svg>
                </div>
                <span className="text-[10px] sm:text-xs text-stone-600 uppercase tracking-wider" style={{ fontFamily: '"Inter", sans-serif' }}>50+ more</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRANSITION 2 ───────────────────────── */}
      <div className="trans-2 h-[30vh] sm:h-[40vh] flex items-center justify-center opacity-0" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(245,158,11,0.25) 0%, transparent 60%)" }}>
        <div className="text-center">
          <div className="w-[1px] h-12 sm:h-16 bg-gradient-to-b from-transparent via-amber-500/30 to-transparent mx-auto mb-4 sm:mb-6" />
          <span className="text-[9px] sm:text-[10px] tracking-[0.4em] sm:tracking-[0.5em] uppercase text-stone-600" style={{ fontFamily: '"Inter", sans-serif' }}>Chapter II — The Discovery</span>
        </div>
      </div>

      {/* ── SCENE 4: THE DISCOVERY — Split ─────── */}
      <section className="scene-discovery relative h-[120vh] overflow-hidden" style={{ background: "linear-gradient(180deg, #0a0908 0%, #111420 50%, #0a0908 100%)" }}>
        <div className="sticky top-0 h-screen flex">
          <div className="split-left absolute left-0 top-0 w-[50%] h-[130%] -top-[15%] overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1501785888041-af3ef285b470" alt="Mountain landscape at golden hour" fill sizes="50vw" quality={75} className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#0a0908]/30" />
          </div>
          <div className="split-right absolute right-0 top-0 w-[50%] h-[130%] -top-[15%] overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e" alt="Tropical ocean with sandy beach" fill sizes="50vw" quality={75} className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0a0908]/30" />
          </div>
          <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-amber-500/15 z-10" />
          <div className="split-center-text relative z-20 m-auto text-center px-4 sm:px-6 opacity-0">
            <span className="text-[10px] tracking-[0.3em] sm:tracking-[0.4em] uppercase text-amber-400 block mb-4 sm:mb-6" style={{ fontFamily: '"Inter", sans-serif' }}>Why We Wander</span>
            <h2 className="text-[clamp(2rem,6vw,6rem)] font-light leading-[0.95]">
              Every journey<br /><span className="italic text-amber-400">transforms</span><br />you.
            </h2>
          </div>
          <div className="split-label absolute bottom-6 sm:bottom-8 left-6 sm:left-8 z-20 opacity-0">
            <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-stone-400" style={{ fontFamily: '"Inter", sans-serif' }}>Mountains</span>
          </div>
          <div className="split-label absolute bottom-6 sm:bottom-8 right-6 sm:right-8 z-20 opacity-0">
            <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-stone-400" style={{ fontFamily: '"Inter", sans-serif' }}>Ocean</span>
          </div>
        </div>
      </section>

      {/* ── SCENE 5: THE WISDOM — Quote ────────── */}
      <section className="scene-wisdom relative min-h-[100vh] flex items-center justify-center py-16 sm:py-20 px-4 sm:px-6" style={{ background: "linear-gradient(180deg, #0a0908 0%, #15120a 40%, #15120a 60%, #0a0908 100%)" }}>
        <div className="absolute inset-0 p-[4vw] sm:p-[6vw]">
          <div className="wisdom-img-wrap relative w-full h-full overflow-hidden rounded-xl sm:rounded-2xl">
            <Image src="https://images.unsplash.com/photo-1469474968028-56623f02e42e" alt="Panoramic mountain landscape" fill sizes="100vw" quality={75} className="object-cover" />
            <div className="absolute inset-0 bg-[#0a0908]/55" />
          </div>
        </div>
        <div className="wisdom-quote relative z-10 max-w-[700px] text-center opacity-0">
          <svg className="w-8 h-8 sm:w-10 sm:h-10 text-amber-500/30 mx-auto mb-6 sm:mb-8" viewBox="0 0 24 24" fill="currentColor"><path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" /></svg>
          <p className="text-[clamp(1.3rem,3vw,3rem)] font-light leading-[1.3] italic px-4">
            "Travel isn't always pretty. It isn't always comfortable. But the journey changes you — it should change you."
          </p>
          <p className="text-[10px] sm:text-[11px] tracking-[0.3em] uppercase text-stone-500 mt-6 sm:mt-8" style={{ fontFamily: '"Inter", sans-serif' }}>— Anthony Bourdain</p>
        </div>
      </section>

      {/* ── SCENE 6: THE COLLECTION — Gallery ──── */}
      <section className="relative py-20 sm:py-32 px-4 sm:px-6 md:px-10" style={{ background: "linear-gradient(180deg, #0a0908 0%, #12100a 30%, #12100a 70%, #0a0908 100%)" }}>
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-12 sm:mb-16">
            <span className="text-[9px] sm:text-[10px] tracking-[0.4em] sm:tracking-[0.5em] uppercase text-amber-500 block mb-3 sm:mb-4" style={{ fontFamily: '"Inter", sans-serif' }}>Chapter III — The Collection</span>
            <div className="overflow-hidden">
              <h2 className="collect-heading text-[clamp(1.8rem,4.5vw,4rem)] font-light leading-[1.05]">
                <div className="overflow-hidden"><span className="inline-block translate-y-[110%]">Moments from</span></div>
                <div className="overflow-hidden"><span className="inline-block translate-y-[110%] italic text-amber-400">around the world.</span></div>
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
            {[
              { img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4", title: "Misty Peaks", loc: "Zhangjiajie, China", tall: false },
              { img: "https://images.unsplash.com/photo-1509023464722-18d996393ca8", title: "Desert Rose", loc: "Sahara, Morocco", tall: true },
              { img: "https://images.unsplash.com/photo-1483347756197-71ef80e95f73", title: "Northern Lights", loc: "Tromsø, Norway", tall: false },
              { img: "https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e", title: "Golden Hour", loc: "Santorini, Greece", tall: true },
              { img: "https://images.unsplash.com/photo-1528181304800-259b08848526", title: "Temple Dawn", loc: "Bagan, Myanmar", tall: false },
              { img: "https://images.unsplash.com/photo-1439853949127-fa647821eba0", title: "Emerald Waters", loc: "Plitvice, Croatia", tall: false },
            ].map((item, i) => (
              <div key={i} className={`collect-card group overflow-hidden rounded-lg sm:rounded-xl opacity-0 cursor-pointer ${item.tall ? "sm:row-span-2" : ""}`}>
                <div className="relative w-full h-full overflow-hidden" style={{ aspectRatio: item.tall ? "3/4.5" : "4/3" }}>
                  <Image src={item.img} alt={item.title} fill sizes="(max-width: 768px) 100vw, 33vw" quality={75} className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <h3 className="text-lg sm:text-xl font-light group-hover:text-amber-400 transition-colors duration-300">{item.title}</h3>
                    <p className="text-[9px] sm:text-[10px] text-stone-400 mt-1" style={{ fontFamily: '"Inter", sans-serif' }}>{item.loc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SCENE 7: TESTIMONIAL ───────────────── */}
      <section className="scene-testi relative py-20 sm:py-32 px-4 sm:px-6 md:px-10 border-t border-stone-800/30" style={{ background: "radial-gradient(ellipse at 30% 50%, rgba(245,158,11,0.25) 0%, transparent 60%)" }}>
        <div className="max-w-[1100px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
          <div className="testi-img relative overflow-hidden rounded-xl sm:rounded-2xl aspect-[4/3]">
            <Image src="https://images.unsplash.com/photo-1469474968028-56623f02e42e" alt="Travelers exploring a mountain landscape" fill sizes="50vw" quality={75} className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908]/40 to-transparent" />
          </div>
          <div className="testi-card opacity-0">
            <span className="text-[9px] sm:text-[10px] tracking-[0.3em] sm:tracking-[0.4em] uppercase text-amber-500 block mb-4 sm:mb-6" style={{ fontFamily: '"Inter", sans-serif' }}>Traveler Stories</span>
            <svg className="w-6 h-6 sm:w-8 sm:h-8 text-amber-500/20 mb-4 sm:mb-6" viewBox="0 0 24 24" fill="currentColor"><path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5c-1.073 0-2.099-.49-2.748-1.179z" /></svg>
            <p className="text-[clamp(1.1rem,2.5vw,1.8rem)] font-light leading-[1.4] italic mb-6 sm:mb-8">
              "Wander didn't just plan our trip — they created an experience that changed how we see the world. Every detail was perfect."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full overflow-hidden">
                <Image src="https://images.unsplash.com/photo-1494790108377-be9c29b29330" alt="Sarah Mitchell" width={48} height={48} quality={75} className="object-cover w-full h-full" />
              </div>
              <div>
                <p className="text-sm font-medium">Sarah Mitchell</p>
                <p className="text-[10px] text-stone-500" style={{ fontFamily: '"Inter", sans-serif' }}>Kyoto Journey, 2024</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SCENE 8: THE NUMBERS ───────────────── */}
      <section className="scene-stats relative py-16 sm:py-24 border-y border-stone-800/30" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(245,158,11,0.18) 0%, transparent 70%)" }}>
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {[
            { val: 50, suffix: "+", label: "Destinations" },
            { val: 12, suffix: "K", label: "Travelers" },
            { val: 35, suffix: "", label: "Countries" },
            { val: 98, suffix: "%", label: "Would Return" },
          ].map((s, i) => (
            <div key={s.label} className="stat-block text-center opacity-0 relative">
              {i < 3 && <div className="stat-divider absolute right-0 top-1/4 bottom-1/4 w-[1px] bg-stone-800/50 origin-top hidden md:block" style={{ transform: "scaleY(0)" }} />}
              <div className="stat-val text-[clamp(2rem,5vw,3.5rem)] font-light" data-target={s.val} data-suffix={s.suffix}>0</div>
              <div className="text-[9px] sm:text-[10px] tracking-[0.2em] sm:tracking-[0.3em] uppercase text-stone-600 mt-2" style={{ fontFamily: '"Inter", sans-serif' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SCENE 9: CTA BAND ──────────────────── */}
      <section className="scene-cta relative py-28 sm:py-40 md:py-48" style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(245,158,11,0.3) 0%, transparent 70%)" }}>
        <div className="cta-band absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" style={{ transform: "scaleX(0)" }} />
        <div className="relative z-10 text-center px-4 sm:px-6">
          <span className="text-[9px] sm:text-[10px] tracking-[0.4em] sm:tracking-[0.5em] uppercase text-amber-500 block mb-8 sm:mb-10" style={{ fontFamily: '"Inter", sans-serif' }}>Chapter IV — The Invitation</span>
          <div className="overflow-hidden pb-2">
            <div className="cta-text overflow-hidden">
              <h2 className="text-[clamp(2rem,6vw,5rem)] font-light leading-[1.1]">
                <span className="inline-block translate-y-[110%]">Your next story</span>
              </h2>
            </div>
          </div>
          <div className="overflow-hidden pb-2">
            <div className="cta-text overflow-hidden">
              <h2 className="text-[clamp(2rem,6vw,5rem)] font-light leading-[1.1]">
                <span className="inline-block translate-y-[110%] italic text-amber-400">starts here.</span>
              </h2>
            </div>
          </div>
          <div className="mt-10 sm:mt-14 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-5">
            <a href="mailto:hello@wander.travel" className="cta-text inline-flex items-center gap-2 text-sm bg-amber-500 text-stone-950 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full font-medium hover:bg-amber-400 transition-colors duration-300" style={{ fontFamily: '"Inter", sans-serif' }}>
              <span className="inline-block translate-y-[110%]">Plan My Journey</span>
              <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none"><path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </a>
            <a href="/destinations" className="cta-text text-sm text-stone-500 hover:text-amber-400 transition-colors duration-300" style={{ fontFamily: '"Inter", sans-serif' }}>
              <span className="inline-block translate-y-[110%]">Browse Destinations</span>
            </a>
          </div>
        </div>
      </section>

      {/* ── SCENE 10: THE END — Enhanced footer ── */}
      <section className="scene-end relative overflow-hidden" style={{ background: "linear-gradient(180deg, #0a0908 0%, #1a1610 40%, #1a1610 60%, #0a0908 100%)" }}>
        {/* Big title */}
        <div className="relative py-20 sm:py-32 px-4 sm:px-6 text-center">
          <div className="end-big-bg absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
            <span className="text-[clamp(6rem,20vw,20rem)] font-light text-stone-900/15 leading-none whitespace-nowrap select-none">WANDER</span>
          </div>
          <div className="relative z-10">
            <h2 className="end-line text-[clamp(2.5rem,8vw,7rem)] font-light leading-[0.9] overflow-hidden mb-8 sm:mb-10">
              <div className="overflow-hidden"><span className="inline-block translate-y-[110%]">The world is</span></div>
              <div className="overflow-hidden"><span className="inline-block translate-y-[110%] italic text-amber-400">waiting.</span></div>
            </h2>
          </div>
        </div>

        {/* Footer grid */}
        <div className="footer-grid border-t border-stone-800/30 px-4 sm:px-6 md:px-10 py-10 sm:py-12">
          <div className="max-w-[1200px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 sm:gap-10">
            <div className="footer-col opacity-0 col-span-2 md:col-span-1">
              <span className="text-xl sm:text-2xl font-light">Wander.</span>
              <p className="text-xs text-stone-600 mt-3 leading-relaxed max-w-[280px]" style={{ fontFamily: '"Inter", sans-serif' }}>Curated journeys to the world's most extraordinary places. Founded 2019, serving adventurers worldwide.</p>
            </div>
            <div className="footer-col opacity-0">
              <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-stone-600 block mb-4" style={{ fontFamily: '"Inter", sans-serif' }}>Explore</span>
              {["Destinations", "Experiences", "Gallery", "About"].map((l) => (
                <a key={l} href={l === "About" ? "/about" : l === "Destinations" ? "/destinations" : `#${l.toLowerCase()}`} className="block text-sm text-stone-500 hover:text-amber-400 transition-colors duration-300 mb-2" style={{ fontFamily: '"Inter", sans-serif' }}>{l}</a>
              ))}
            </div>
            <div className="footer-col opacity-0">
              <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-stone-600 block mb-4" style={{ fontFamily: '"Inter", sans-serif' }}>Connect</span>
              {["Instagram", "YouTube", "Pinterest", "TikTok"].map((l) => (
                <a key={l} href="#" className="block text-sm text-stone-500 hover:text-amber-400 transition-colors duration-300 mb-2" style={{ fontFamily: '"Inter", sans-serif' }}>{l}</a>
              ))}
            </div>
            <div className="footer-col opacity-0">
              <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-stone-600 block mb-4" style={{ fontFamily: '"Inter", sans-serif' }}>Contact</span>
              <a href="mailto:hello@wander.travel" className="block text-sm text-stone-500 hover:text-amber-400 transition-colors duration-300 mb-2" style={{ fontFamily: '"Inter", sans-serif' }}>hello@wander.travel</a>
              <p className="text-sm text-stone-500" style={{ fontFamily: '"Inter", sans-serif' }}>+1 (234) 567-890</p>
              <p className="text-sm text-stone-500 mt-2" style={{ fontFamily: '"Inter", sans-serif' }}>San Francisco, CA</p>
            </div>
          </div>

          <div className="max-w-[1200px] mx-auto mt-10 sm:mt-12 pt-6 sm:pt-8 border-t border-stone-800/30 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
            <span className="text-[9px] sm:text-[10px] text-stone-700" style={{ fontFamily: '"Inter", sans-serif' }}>© 2026 Wander. All rights reserved.</span>
            <div className="flex items-center gap-2">
              <span className="text-[9px] sm:text-[10px] text-stone-700" style={{ fontFamily: '"Inter", sans-serif' }}>Crafted with</span>
              <span className="text-amber-500 text-xs">♥</span>
              <span className="text-[9px] sm:text-[10px] text-stone-700" style={{ fontFamily: '"Inter", sans-serif' }}>for adventurers</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
