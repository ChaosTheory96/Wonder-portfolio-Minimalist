"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

export default function Preloader() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const tl = gsap.timeline();

    // Compass/coordinates text animation
    tl.fromTo(".preloader-line span", { y: "100%" }, {
      y: "0%", stagger: 0.08, duration: 0.6, ease: "power4.out",
    });

    // Counter
    const counterEl = el.querySelector<HTMLElement>(".preloader-count");
    if (counterEl) {
      const obj = { val: 0 };
      tl.to(obj, {
        val: 100, duration: 2, ease: "power2.inOut",
        onUpdate: () => { counterEl.textContent = Math.round(obj.val).toString(); },
      }, 0.3);
    }

    // Progress line
    tl.to(".preloader-progress", { scaleX: 1, duration: 2, ease: "power2.inOut" }, 0.3);

    // Coordinates fade in
    tl.fromTo(".preloader-coord", { opacity: 0 }, { opacity: 1, duration: 0.5, stagger: 0.15, ease: "power3.out" }, 0.5);

    // Exit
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
            <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-stone-600 block mb-1" style={{ fontFamily: '"Inter", sans-serif' }}>Lat</span>
            <span className="text-lg sm:text-xl font-light text-stone-400">36.3932° N</span>
          </div>
          <div className="w-[1px] bg-stone-800" />
          <div className="preloader-coord text-center opacity-0">
            <span className="text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-stone-600 block mb-1" style={{ fontFamily: '"Inter", sans-serif' }}>Long</span>
            <span className="text-lg sm:text-xl font-light text-stone-400">25.4615° E</span>
          </div>
        </div>

        {/* Counter */}
        <div className="flex items-baseline gap-2 mb-6">
          <span className="preloader-count text-[clamp(4rem,12vw,10rem)] font-light leading-none">0</span>
          <span className="text-2xl sm:text-3xl font-light text-stone-600">%</span>
        </div>

        {/* Progress bar */}
        <div className="w-[180px] sm:w-[220px] h-[1px] bg-stone-800 mb-8 overflow-hidden">
          <div className="preloader-progress w-full h-full bg-amber-500 origin-left" style={{ transform: "scaleX(0)" }} />
        </div>

        {/* Text lines */}
        <div className="text-center">
          <div className="preloader-line overflow-hidden">
            <span className="inline-block text-[10px] sm:text-[11px] tracking-[0.4em] sm:tracking-[0.5em] uppercase text-stone-600 translate-y-[100%]" style={{ fontFamily: '"Inter", sans-serif' }}>Preparing your journey</span>
          </div>
        </div>
      </div>
    </div>
  );
}
