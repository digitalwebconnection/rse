/* --------------------------------------------------------------------
   WhatWeServe.tsx – services strip (blue → orange → yellow palette)
-------------------------------------------------------------------- */
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FiZap,
  FiDroplet,
  FiWind,
  FiSun,
  FiTrendingUp,
  FiShield,
} from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

/* service data */
const services = [
  { icon: FiSun, title: "High-Rise Installations ", desc: "Specialists in solar solutions for apartments, towers, and societies." },
  { icon: FiWind, title: "Eco-Friendly Solutions", desc: "Use clean energy to make a positive impact and a better world." },
  { icon: FiDroplet, title: "Trusted Industry Experience", desc: "Delivering years of experience with solar panels across the city" },
  { icon: FiZap, title: " Lower electricity bills", desc: "Lower electricity bills Save extra money on electricity bill with our solar solution" },
  { icon: FiTrendingUp, title: " 24*7 Support", desc: "Get support anytime to keep your solar system working well." },
  { icon: FiShield, title: "Customised Solar solution", desc: "Solar panels that work well on your roof and fulfill power needs." },
];

export default function WhatWeServe() {
  const section = useRef<HTMLElement>(null);
  const grid = useRef<HTMLDivElement>(null);

  /* ── reveal timeline ───────────────────────────────────────── */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: { trigger: section.current, start: "top 85%" },
      });

      tl.from(section.current, { opacity: 0, scale: 0.96, duration: 0.6 })
        .from(
          ".serve-headline",
          { y: 40, opacity: 0, duration: 0.6, ease: "power3.out" },
          "-=0.3",
        )
        .from(
          grid.current ? Array.from(grid.current.children) : [],
          {
            opacity: 0,
            rotateY: 40,
            z: -40,
            duration: 0.8,
            ease: "power3.out",
            stagger: 0.12,
            transformOrigin: "left center",
          },
          "-=0.2",
        );
    }, section);
    return () => ctx.revert();
  }, []);

  /* ── desktop pointer-tilt only ─────────────────────────────── */
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const tilt = (e: MouseEvent) => {
        const card = (e.target as HTMLElement).closest(".card") as HTMLElement | null;
        if (!card) return;
        const { width, height, left, top } = card.getBoundingClientRect();
        const x = e.clientX - left - width / 2;
        const y = e.clientY - top - height / 2;
        gsap.to(card, {
          rotateX: (-y / height) * 6,
          rotateY: (x / width) * 8,
          scale: 1.06,
          duration: 0.4,
        });
      };
      const reset = (e: MouseEvent) => {
        const card = (e.target as HTMLElement).closest(".card") as HTMLElement | null;
        if (card) gsap.to(card, { rotateX: 0, rotateY: 0, scale: 1, duration: 0.6 });
      };
      grid.current?.addEventListener("mousemove", tilt);
      grid.current?.addEventListener("mouseleave", reset);

      return () => {
        grid.current?.removeEventListener("mousemove", tilt);
        grid.current?.removeEventListener("mouseleave", reset);
      };
    });
    return () => mm.revert();
  }, []);

  /* ── JSX ───────────────────────────────────────────────────── */
  return (
    <section
      ref={section}
      id="services"
      className="relative mx-auto max-w-7xl px-4 md:px-8 py-24"
    >
      {/* soft radial backdrop (cooler hue) */}
      <div className="absolute inset-0 -z-10 bg-gradient-radial
                      from-white via-[#eef6ff] to-[#e6f3ff]" />

      {/* heading */}
      <div className="text-center space-y-2 mb-14 md:mb-16">
        <p className="uppercase text-sm tracking-widest text-blue-600 font-semibold">
          What we serve
        </p>
        <h2 className="serve-headline text-3xl md:text-5xl font-extrabold">
          Trusted for Our Innovative <span> </span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r
                           from-blue-600 via-orange-500 to-yellow-400">
            Solar Panel Solutions
          </span>
        </h2>
      </div>

      {/* cards */}
      <div
        ref={grid}
        className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3 perspective-[1200px]"
      >
        {services.map(({ icon: Icon, title, desc }) => (
          <article
            key={title}
            className="card relative bg-white/40 backdrop-blur-md
                       rounded-2xl shadow-lg border border-white/30 p-10
                       transition-transform outline-none
                       after:absolute after:inset-0 after:rounded-2xl
                       after:ring-2 after:ring-transparent after:transition
                       hover:border-yellow-300 hover:after:ring-yellow-300/40
                       focus-visible:ring-2 focus-visible:ring-yellow-400"
            tabIndex={0}
          >
            {/* icon badge */}
            <div className="mb-6 flex h-14 w-14 items-center justify-center
                            rounded-xl bg-gradient-to-tr
                            from-blue-600 via-orange-500 to-yellow-400
                            text-white text-2xl shadow shadow-orange-200/40">
              <Icon />
            </div>

            <h3 className="mb-3 text-lg md:text-xl font-semibold">{title}</h3>
            <p className="text-sm leading-relaxed text-gray-700">{desc}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
