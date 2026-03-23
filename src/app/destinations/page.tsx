"use client";

import React, { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const allDestinations = [
  { name: "Santorini", country: "Greece", region: "Europe", img: "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800&q=80", desc: "White-washed cliffs overlooking the Aegean Sea." },
  { name: "Kyoto", country: "Japan", region: "Asia", img: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=800&q=80", desc: "Ancient temples wrapped in cherry blossoms." },
  { name: "Patagonia", country: "Argentina", region: "Americas", img: "https://images.unsplash.com/photo-1531761535209-180857e963b9?w=800&q=80", desc: "Untouched wilderness at the edge of the world." },
  { name: "Marrakech", country: "Morocco", region: "Africa", img: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?w=800&q=80", desc: "Spice markets and desert sunsets." },
  { name: "Iceland", country: "Nordic", region: "Europe", img: "https://images.unsplash.com/photo-1476610182048-b716b8518aae?w=800&q=80", desc: "Northern lights over volcanic landscapes." },
  { name: "Bali", country: "Indonesia", region: "Asia", img: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800&q=80", desc: "Rice terraces and sacred temples." },
  { name: "Amalfi Coast", country: "Italy", region: "Europe", img: "https://images.unsplash.com/photo-1534008897995-27a23e859048?w=800&q=80", desc: "Pastel villages clinging to Mediterranean cliffs." },
  { name: "Sahara", country: "Morocco", region: "Africa", img: "https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=800&q=80", desc: "Endless golden dunes under starlit skies." },
  { name: "Tromsø", country: "Norway", region: "Europe", img: "https://images.unsplash.com/photo-1483347756197-71ef80e95f73?w=800&q=80", desc: "Arctic adventures and aurora borealis." },
  { name: "Bagan", country: "Myanmar", region: "Asia", img: "https://images.unsplash.com/photo-1528181304800-259b08848526?w=800&q=80", desc: "Thousands of temples across misty plains." },
  { name: "Plitvice", country: "Croatia", region: "Europe", img: "https://images.unsplash.com/photo-1432405972618-c6b0cfba8678?w=800&q=80", desc: "Cascading lakes in emerald forests." },
  { name: "Maldives", country: "Indian Ocean", region: "Asia", img: "https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=800&q=80", desc: "Overwater villas on crystal-clear lagoons." },
];

const regions = ["All", "Europe", "Asia", "Americas", "Africa"];

export default function DestinationsPage() {
  const scope = useRef<HTMLDivElement>(null);
  const [activeRegion, setActiveRegion] = useState("All");

  const filtered = activeRegion === "All" ? allDestinations : allDestinations.filter((d) => d.region === activeRegion);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => { lenis.raf(time * 1000); };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    const ctx = gsap.context(() => {
      gsap.fromTo(".dest-hero-title span", { y: "110%" }, { y: "0%", stagger: 0.1, duration: 0.8, ease: "power4.out", delay: 0.3 });
      gsap.fromTo(".dest-hero-sub", { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.8, ease: "power3.out" });
    }, scope);

    return () => { lenis.destroy(); gsap.ticker.remove(tick); ctx.revert(); };
  }, []);

  useEffect(() => {
    gsap.utils.toArray<HTMLElement>(".dest-grid-card").forEach((card, i) => {
      gsap.fromTo(card, { opacity: 0, y: 50, scale: 0.97 }, {
        opacity: 1, y: 0, scale: 1, duration: 0.6, delay: i * 0.08, ease: "power3.out",
      });
    });
  }, [activeRegion]);

  return (
    <div ref={scope} className="min-h-screen bg-[#0a0908] text-[#f5f0e8]">
      {/* Nav */}
      <nav className="fixed top-0 left-0 w-full z-[100] px-4 sm:px-6 md:px-10 py-5 sm:py-6 flex items-center justify-between">
        <a href="/" className="text-xl font-light tracking-wider">Wander.</a>
        <div className="hidden md:flex items-center gap-8">
          <a href="/destinations" className="text-[11px] tracking-[0.2em] uppercase text-amber-400" style={{ fontFamily: '"Inter", sans-serif' }}>Destinations</a>
          <a href="/about" className="text-[11px] tracking-[0.2em] uppercase text-stone-500 hover:text-amber-400 transition-colors" style={{ fontFamily: '"Inter", sans-serif' }}>About</a>
          <a href="/" className="text-[11px] tracking-[0.2em] uppercase text-stone-500 hover:text-amber-400 transition-colors" style={{ fontFamily: '"Inter", sans-serif' }}>Home</a>
        </div>
        <a href="mailto:hello@wander.travel" className="text-[11px] tracking-[0.15em] uppercase bg-amber-500 text-stone-950 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full font-medium hover:bg-amber-400 transition-colors" style={{ fontFamily: '"Inter", sans-serif' }}>Book a Trip</a>
      </nav>

      {/* Hero */}
      <section className="pt-32 sm:pt-40 pb-16 sm:pb-20 px-4 sm:px-6 md:px-10">
        <div className="max-w-[1200px] mx-auto">
          <span className="text-[9px] sm:text-[10px] tracking-[0.4em] sm:tracking-[0.5em] uppercase text-amber-500 block mb-4 sm:mb-6" style={{ fontFamily: '"Inter", sans-serif' }}>Explore</span>
          <h1 className="dest-hero-title text-[clamp(2.5rem,8vw,7rem)] font-light leading-[0.9] overflow-hidden mb-6">
            <div className="overflow-hidden"><span className="inline-block translate-y-[110%]">Our</span></div>
            <div className="overflow-hidden"><span className="inline-block translate-y-[110%] italic text-amber-400">Destinations.</span></div>
          </h1>
          <p className="dest-hero-sub text-base sm:text-lg text-stone-500 max-w-[500px] opacity-0" style={{ fontFamily: '"Inter", sans-serif' }}>
            From ancient cities to untouched wilderness — discover where your next journey begins.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="px-4 sm:px-6 md:px-10 pb-8 sm:pb-12">
        <div className="max-w-[1200px] mx-auto flex gap-3 sm:gap-4 flex-wrap">
          {regions.map((r) => (
            <button key={r} onClick={() => setActiveRegion(r)} className={`text-[10px] sm:text-[11px] tracking-[0.15em] uppercase px-4 sm:px-5 py-2 rounded-full border transition-all duration-300 ${activeRegion === r ? "bg-amber-500 text-stone-950 border-amber-500" : "border-stone-800 text-stone-500 hover:border-stone-600"}`} style={{ fontFamily: '"Inter", sans-serif' }}>{r}</button>
          ))}
        </div>
      </section>

      {/* Grid */}
      <section className="px-4 sm:px-6 md:px-10 pb-20 sm:pb-32">
        <div className="max-w-[1200px] mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {filtered.map((d, i) => (
            <div key={d.name} className="dest-grid-card group cursor-pointer opacity-0">
              <div className="relative overflow-hidden rounded-xl aspect-[3/4] mb-3 sm:mb-4">
                <img src={d.img} alt={d.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0908]/70 via-transparent to-transparent" />
                <div className="absolute top-3 sm:top-4 right-3 sm:right-4">
                  <span className="text-[9px] sm:text-[10px] tracking-[0.15em] uppercase text-stone-400 bg-[#0a0908]/40 backdrop-blur-sm px-2 sm:px-3 py-1 rounded-full" style={{ fontFamily: '"Inter", sans-serif' }}>{d.region}</span>
                </div>
              </div>
              <span className="text-[9px] sm:text-[10px] tracking-[0.2em] uppercase text-stone-600" style={{ fontFamily: '"Inter", sans-serif' }}>{d.country}</span>
              <h3 className="text-xl sm:text-2xl font-light group-hover:text-amber-400 transition-colors duration-300">{d.name}</h3>
              <p className="text-xs sm:text-sm text-stone-600 mt-1" style={{ fontFamily: '"Inter", sans-serif' }}>{d.desc}</p>
            </div>
          ))}
        </div>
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
