// src/components/PromoBelt.tsx
import { useRef, useEffect } from "react";
import { gsap } from "gsap";

/* headline snippets for Rising Sun Electric */
const messages = [
  "POWERING  POSSIBILITIES",
  "RISING  SUN  ELECTRIC",
  "CLEAN  ENERGY  ·  SMART  FUTURE",
];

export default function PromoBelt() {
  const track = useRef<HTMLDivElement>(null);

  /* infinite marquee ------------------------------ */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const shift = track.current!.scrollWidth / 2; // slide half-width then reset
      gsap.to(track.current, {
        x: -shift,
        duration: 28,
        ease: "none",
        repeat: -1,
      });
    });
    return () => ctx.revert();
  }, []);

  /* build long repeating strip */
  const beltContent = Array.from({ length: 8 }).flatMap((_, copy) =>
    messages.map((txt, i) => (
      <span
        key={`${copy}-${i}`}
        className="flex items-center whitespace-nowrap font-semibold tracking-wider
                   text-white text-sm sm:text-base lg:text-lg h-14"
      >
        <span className="mx-4 text-yellow-300 text-xl">★</span>
        {txt}
      </span>
    ))
  );

  return (
    <div className="relative overflow-hidden">
      {/* gradient backdrop */}
      <div className="absolute inset-0 bg-gradient-to-r
                      from-orange-800 via-orange-600 to-yellow-500" />

      {/* scrolling track */}
      <div
        ref={track}
        className="relative flex whitespace-nowrap py-3"
        /* duplicate once for seamless loop */
      >
        {beltContent}
        {beltContent}
      </div>
    </div>
  );
}
