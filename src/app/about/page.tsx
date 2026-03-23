"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const scope = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => { lenis.raf(time * 1000); };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      // Hero
      gsap.fromTo(".about-title span", { y: "110%" }, { y: "0%", stagger: 0.1, duration: 0.8, ease: "power4.out", delay: 0.3 });
      gsap.fromTo(".about-sub", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.8, ease: "power3.out" });

      // Image
      gsap.fromTo(".about-hero-img", { clipPath: "inset(100% 0 0 0)" }, {
        clipPath: "inset(0% 0 0 0)", duration: 1.2, ease: "power4.out", delay: 0.5,
      });

      // Story blocks
      gsap.utils.toArray<HTMLElement>(".story-block").forEach((block, i) => {
        gsap.fromTo(block, { opacity: 0, y: 50 }, {
          opacity: 1, y: 0, duration: 0.8, ease: "power3.out",
          scrollTrigger: { trigger: block, start: "top 80%" },
        });
      });

      // Team images
      gsap.utils.toArray<HTMLElement>(".team-card").forEach((card, i) => {
        gsap.fromTo(card, { opacity: 0, y: 40, scale: 0.95 }, {
          opacity: 1, y: 0, scale: 1, duration: 0.6, delay: i * 0.1, ease: "power3.out",
          scrollTrigger: { trigger: card, start: "top 85%" },
        });
      });

      // Values
      gsap.utils.toArray<HTMLElement>(".value-item").forEach((item, i) => {
        gsap.fromTo(item, { opacity: 0, x: -30 }, {
          opacity: 1, x: 0, duration: 0.6, delay: i * 0.1, ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 85%" },
        });
      });
    }, scope);

    return () => { lenis.destroy(); gsap.ticker.remove(tick); ctx.revert(); };
  }, []);

  return (
    <div ref={scope} className="min-h-screen bg-[#0a0908] text-[#f5f0e8]">
      {/* Nav */}
      <nav className="fixed top-0 left-0 w-full z-[100] px-4 sm:px-6 md:px-10 py-5 sm:py-6 flex items-center justify-between">
        <a href="/" className="text-xl font-light tracking-wider">Wander.</a>
        <div className="hidden md:flex items-center gap-8">
          <a href="/destinations" className="text-[11px] tracking-[0.2em] uppercase text-stone-500 hover:text-amber-400 transition-colors" style={{ fontFamily: '"Inter", sans-serif' }}>Destinations</a>
          <a href="/about" className="text-[11px] tracking-[0.2em] uppercase text-amber-400" style={{ fontFamily: '"Inter", sans-serif' }}>About</a>
          <a href="/" className="text-[11px] tracking-[0.2em] uppercase text-stone-500 hover:text-amber-400 transition-colors" style={{ fontFamily: '"Inter", sans-serif' }}>Home</a>
        </div>
        <a href="mailto:hello@wander.travel" className="text-[11px] tracking-[0.15em] uppercase bg-amber-500 text-stone-950 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-medium hover:bg-amber-400 transition-colors" style={{ fontFamily: '"Inter", sans-serif' }}>Book a Trip</a>
      </nav>

      {/* Hero */}
      <section className="pt-32 sm:pt-40 pb-12 sm:pb-16 px-4 sm:px-6 md:px-10">
        <div className="max-w-[1200px] mx-auto">
          <span className="text-[9px] sm:text-[10px] tracking-[0.4em] sm:tracking-[0.5em] uppercase text-amber-500 block mb-4 sm:mb-6" style={{ fontFamily: '"Inter", sans-serif' }}>Our Story</span>
          <h1 className="about-title text-[clamp(2.5rem,8vw,7rem)] font-light leading-[0.9] overflow-hidden mb-6">
            <div className="overflow-hidden"><span className="inline-block translate-y-[110%]">We are</span></div>
            <div className="overflow-hidden"><span className="inline-block translate-y-[110%] italic text-amber-400">Wander.</span></div>
          </h1>
          <p className="about-sub text-base sm:text-lg text-stone-500 max-w-[550px] opacity-0 leading-relaxed" style={{ fontFamily: '"Inter", sans-serif' }}>
            A collective of photographers, storytellers, and adventurers who believe travel is the greatest form of education.
          </p>
        </div>
      </section>

      {/* Hero image */}
      <section className="px-4 sm:px-6 md:px-10 pb-16 sm:pb-24">
        <div className="max-w-[1200px] mx-auto">
          <div className="about-hero-img relative overflow-hidden rounded-xl sm:rounded-2xl aspect-[16/7]">
            <Image src="https://images.unsplash.com/photo-1469474968028-56623f02e42e" alt="Wander team" fill sizes="100vw" quality={75} className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908]/40 to-transparent" />
          </div>
        </div>
      </section>

      {/* Story blocks */}
      <section className="px-4 sm:px-6 md:px-10 pb-20 sm:pb-32">
        <div className="max-w-[1000px] mx-auto space-y-16 sm:space-y-24">
          <div className="story-block grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center opacity-0">
            <div>
              <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-amber-500 block mb-3 sm:mb-4" style={{ fontFamily: '"Inter", sans-serif' }}>How It Started</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-light leading-[1.1] mb-4 sm:mb-6">Born from a<br /><span className="italic text-amber-400">shared passion.</span></h2>
              <p className="text-sm sm:text-base text-stone-500 leading-relaxed" style={{ fontFamily: '"Inter", sans-serif' }}>
                In 2019, three friends met at a hostel in Lisbon. Each had spent years exploring different corners of the world — from the markets of Marrakech to the peaks of Patagonia. They realized that the best journeys weren't found in guidebooks, but through local connections and genuine curiosity.
              </p>
            </div>
            <div className="relative overflow-hidden rounded-xl aspect-[4/3]">
              <Image src="https://images.unsplash.com/photo-1527631746610-bca00a040d60" alt="Travelers on a mountain trail" fill sizes="50vw" quality={75} className="object-cover" />
            </div>
          </div>

          <div className="story-block grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center opacity-0">
            <div className="relative overflow-hidden rounded-xl aspect-[4/3] order-2 md:order-1">
              <Image src="https://images.unsplash.com/photo-1504280390367-361c6d9f38f4" alt="Camping under the stars" fill sizes="50vw" quality={75} className="object-cover" />
            </div>
            <div className="order-1 md:order-2">
              <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-amber-500 block mb-3 sm:mb-4" style={{ fontFamily: '"Inter", sans-serif' }}>What We Do</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-light leading-[1.1] mb-4 sm:mb-6">Every trip is<br /><span className="italic text-amber-400">handcrafted.</span></h2>
              <p className="text-sm sm:text-base text-stone-500 leading-relaxed" style={{ fontFamily: '"Inter", sans-serif' }}>
                We don't sell packages. We create experiences. Every journey starts with a conversation — understanding who you are, what excites you, and what you're seeking. Then we build something unique, working with local guides, hidden gems, and moments that can't be Googled.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-10 border-y border-stone-800/30">
        <div className="max-w-[1000px] mx-auto">
          <span className="text-[9px] sm:text-[10px] tracking-[0.4em] sm:tracking-[0.5em] uppercase text-amber-500 block mb-8 sm:mb-12" style={{ fontFamily: '"Inter", sans-serif' }}>Our Values</span>
          <div className="space-y-0">
            {[
              { num: "01", title: "Authenticity", desc: "We partner with local communities to create genuine experiences, not tourist traps." },
              { num: "02", title: "Sustainability", desc: "Every journey is designed to give back to the places we visit, not take from them." },
              { num: "03", title: "Curiosity", desc: "We seek the unknown, the unexpected, the stories that haven't been told yet." },
              { num: "04", title: "Connection", desc: "Travel should bring people together — across cultures, languages, and borders." },
            ].map((v) => (
              <div key={v.num} className="value-item group border-t border-stone-800/30 py-6 sm:py-8 opacity-0">
                <div className="flex items-start gap-4 sm:gap-6">
                  <span className="text-[11px] sm:text-[12px] text-stone-600 mt-1 font-mono">{v.num}</span>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-light group-hover:text-amber-400 transition-colors duration-300 mb-1 sm:mb-2">{v.title}</h3>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed max-w-[450px]" style={{ fontFamily: '"Inter", sans-serif' }}>{v.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 md:px-10">
        <div className="max-w-[1000px] mx-auto">
          <span className="text-[9px] sm:text-[10px] tracking-[0.4em] sm:tracking-[0.5em] uppercase text-amber-500 block mb-3 sm:mb-4" style={{ fontFamily: '"Inter", sans-serif' }}>The Team</span>
          <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-light leading-[1.1] mb-10 sm:mb-16">The people behind<br /><span className="italic text-amber-400">your journey.</span></h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {[
              { name: "Elena Vasquez", role: "Founder & Lead Curator", img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330" },
              { name: "James Chen", role: "Head of Experiences", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d" },
              { name: "Aisha Patel", role: "Creative Director", img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb" },
            ].map((m) => (
              <div key={m.name} className="team-card opacity-0">
                <div className="relative overflow-hidden rounded-xl aspect-[3/4] mb-4 sm:mb-5">
                  <Image src={m.img} alt={m.name} fill sizes="33vw" quality={75} className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908]/40 to-transparent" />
                </div>
                <h3 className="text-lg sm:text-xl font-light">{m.name}</h3>
                <p className="text-[10px] sm:text-xs text-stone-500 mt-1" style={{ fontFamily: '"Inter", sans-serif' }}>{m.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 sm:py-32 px-4 sm:px-6 text-center border-t border-stone-800/30">
        <h2 className="text-[clamp(2rem,6vw,5rem)] font-light leading-[0.95] mb-6 sm:mb-8">
          Ready to <span className="italic text-amber-400">wander?</span>
        </h2>
        <a href="mailto:hello@wander.travel" className="inline-flex items-center gap-2 text-sm bg-amber-500 text-stone-950 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full font-medium hover:bg-amber-400 transition-colors" style={{ fontFamily: '"Inter", sans-serif' }}>
          Start Planning
          <svg className="w-4 h-4" viewBox="0 0 16 16" fill="none"><path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
        </a>
      </section>

      {/* Footer */}
      <footer className="border-t border-stone-800/30 px-4 sm:px-6 md:px-10 py-8 sm:py-10">
        <div className="max-w-[1200px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
          <a href="/" className="text-lg font-light">Wander.</a>
          <span className="text-[9px] sm:text-[10px] text-stone-700" style={{ fontFamily: '"Inter", sans-serif' }}>© 2026 Wander. All rights reserved.</span>
          <div className="flex gap-4 sm:gap-6">
            {["Instagram", "YouTube", "Pinterest"].map((s) => (
              <a key={s} href="#" className="text-[9px] sm:text-[10px] tracking-[0.15em] uppercase text-stone-600 hover:text-amber-400 transition-colors" style={{ fontFamily: '"Inter", sans-serif' }}>{s}</a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
