/********************************************************************
  OffGridSolar.tsx – Rising Sun Electric
  • Hero now shows the JPEG as a zoom-in background
  • Accordion height tween fixed (scrollHeight → 0)
  • No video tag / 404s
********************************************************************/
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FiZap,
  FiBattery,
  FiGrid,
  FiSun,
  FiChevronDown,
  FiChevronUp,
} from "react-icons/fi";

/* bundler-safe import of the hero image */
import heroImg from "../../assets/13.jpg";

gsap.registerPlugin(ScrollTrigger);

/* ───────────────────────── Static content ───────────────────────── */
const FAQ = [
  {
    q: "How many solar panels and batteries do I need?",
    a: "For a normal house that uses around 300–500 kWh per month, you may need a 3–5 kW solar panel system with a 5–10 kWh battery bank, depending on your sunlight hours and appliance usage. ",
  },
  {
    q: "How much does going fully off-grid cost?",
    a: "For a typical home using 300–500 kWh per month, an off-grid system with batteries usually costs around ₹15–30 lakh, depending on battery size and location. Grid-tied systems are cheaper, costing ₹4–12 lakh.",
  },
  {
    q: "Can off-grid systems run all household appliances?",
    a: "Yes, off-grid systems can power all your appliances if they are properly sized. With efficient inverters and batteries, you can run lights, refrigerators, air conditioners, and washing machines. It's a good idea to choose energy-efficient appliances. ",
  },
  {
    q: "What about performance during cloudy or winter days?",
    a: "Off-grid systems use battery storage to make up for low sunlight. During long periods of cloudiness, you may need to cut back on your usage or use a backup generator to keep your power on.",
  },
];

const SIZES = [
  { kw: 3,  kwh: 6,  homes: "Tiny home / weekend cabin" },
  { kw: 5,  kwh: 10, homes: "2-bed rural house" },
  { kw: 8,  kwh: 15, homes: "Large farmhouse" },
  { kw: 12, kwh: 24, homes: "Eco-lodge / micro-resort" },
];

/* ───────────────────────── Component ───────────────────────── */
export default function OffGridSolar() {
  const heroBg    = useRef<HTMLDivElement>(null);
  const heroText  = useRef<HTMLDivElement>(null);
  const cardsRef  = useRef<HTMLDivElement>(null);
  const blocksRef = useRef<HTMLDivElement>(null);
  const tableRef  = useRef<HTMLTableElement>(null);
  const faqRef    = useRef<HTMLDivElement>(null);

  /* hero zoom & text stagger */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        heroBg.current,
        { scale: 1.15 },
        { scale: 1, duration: 3, ease: "power2.out" }
      );

      gsap.from(heroText.current?.children || [], {
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 0.8,
        delay: 0.2,
      });
    });
    return () => ctx.revert();
  }, []);

  /* benefit card flip */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(cardsRef.current?.children || [], {
        opacity: 0,
        rotateY: 40,
        z: -40,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: { trigger: cardsRef.current, start: "top 75%" },
      });
    });
    return () => ctx.revert();
  }, []);

  /* block tilt (desktop) */
  useEffect(() => {
    const tilt = (e: MouseEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLDivElement>(".block");
      if (!card) return;
      const { width, height, left, top } = card.getBoundingClientRect();
      const x = e.clientX - left - width / 2;
      const y = e.clientY - top  - height / 2;
      gsap.to(card, { rotateX: (-y / height) * 6, rotateY: (x / width) * 6, duration: 0.4 });
    };
    const reset = (e: MouseEvent) => {
      const card = (e.target as HTMLElement).closest<HTMLDivElement>(".block");
      if (card) gsap.to(card, { rotateX: 0, rotateY: 0, duration: 0.6 });
    };
    blocksRef.current?.addEventListener("mousemove", tilt);
    blocksRef.current?.addEventListener("mouseleave", reset);
    return () => {
      blocksRef.current?.removeEventListener("mousemove", tilt);
      blocksRef.current?.removeEventListener("mouseleave", reset);
    };
  }, []);

  /* table counters */
  useEffect(() => {
    const ctx = gsap.context(() => {
      tableRef.current
        ?.querySelectorAll("[data-val]")
        .forEach((el) =>
          ScrollTrigger.create({
            trigger: el,
            start: "top 90%",
            once: true,
            onEnter: () => {
              const end = +el.getAttribute("data-val")!;
              const obj = { v: 0 };
              gsap.to(obj, {
                v: end,
                duration: 2,
                onUpdate: () => { el.textContent = obj.v.toString(); },
              });
            },
          })
        );
    });
    return () => ctx.revert();
  }, []);

  return (
    <main className="space-y-32">

      {/* HERO */}
      <section className="relative h-[85vh] overflow-hidden">
        <div
          ref={heroBg}
          className="absolute inset-0 bg-center bg-cover"
          style={{ backgroundImage: `url(${heroImg})` }}
        />
        <div className="absolute inset-0 bg-black/40" />
        <div
          ref={heroText}
          className="relative z-10 flex flex-col items-center justify-center
                     h-full text-center text-white px-4"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Off-grid solar panel
          </h1>
          <p className="max-w-2xl text-lg md:text-2xl mb-8">
            Adani Solar offers off-grid solutions that provide power anywhere. You can stay away from the main power lines and use clean energy.
          </p>
          <a
            href="#table"
            className="inline-block px-6 py-3 rounded-full font-semibold text-white"
            style={{
              background: "linear-gradient(180deg,#FDC115 0%,#EE5F3C 100%)",
            }}
          >
            Explore Project
          </a>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">
          Why Choose Off-Grid Solar Panels?
        </h2>
        <div
          ref={cardsRef}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 perspective-[1200px]"
        >
          {[
            { icon: FiZap,     title: "Environmentally Friendly", text: "Reduce CO₂ emissions and promote sustainable living." },
            { icon: FiBattery, title: "Reliable During Outages  ",    text: "Remain powered even when the main grid fails." },
            { icon: FiSun,     title: "No Grid Connection  ",  text: "Perfect for remote areas without electricity access." },
          ].map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="relative bg-white/30 backdrop-blur-md p-10
                         rounded-2xl shadow-lg border border-white/40"
            >
              <div
                className="h-14 w-14 flex items-center justify-center
                           rounded-xl text-white text-2xl mb-6"
                style={{ background: "linear-gradient(180deg,#FDC115 0%,#EE5F3C 100%)" }}
              >
                <Icon />
              </div>
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-gray-700 text-sm">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* BUILDING BLOCKS */}
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">
          Core Components of an Off-Grid Solar System
        </h2>
        <div ref={blocksRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: FiSun,     title: "Charge Controller",        desc: "Safely protects batteries from overcharging and damage." },
            { icon: FiBattery, title: "Battery Bank",    desc: "Stores solar energy for backup power whenever needed." },
            { icon: FiGrid,    title: "Inverter", desc: "Efficiently converts DC power to AC for appliances. " },
            { icon: FiZap,     title: "Wiring & Connectors",  desc: "Ensure secure, strong, and efficient electrical connections." },
          ].map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="block relative bg-white p-8 rounded-2xl shadow-md transition-transform block"
            >
              <div
                className="h-12 w-12 flex items-center justify-center rounded-lg
                           text-white text-xl mb-4"
                style={{ background: "linear-gradient(180deg,#FDC115 0%,#EE5F3C 100%)" }}
              >
                <Icon />
              </div>
              <h4 className="font-semibold mb-1">{title}</h4>
              <p className="text-sm text-gray-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SIZE TABLE */}
      <section id="table" className="max-w-5xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">
          Typical System Sizes
        </h2>
        <div className="overflow-x-auto">
          <table ref={tableRef} className="min-w-[640px] w-full text-left border-collapse">
            <thead>
              <tr className="text-sm uppercase text-gray-500">
                <th className="pb-3">PV Capacity (kW)</th>
                <th className="pb-3">Battery Storage (kWh)</th>
                <th className="pb-3">Suitable For</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {SIZES.map(({ kw, kwh, homes }) => (
                <tr key={kw} className="text-sm">
                  <td data-val={kw}  className="py-4 font-semibold text-[#EE5F3C]">0</td>
                  <td data-val={kwh} className="py-4 font-semibold text-[#EE5F3C]">0</td>
                  <td className="py-4">{homes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-5xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">
          Off-Grid FAQ
        </h2>
        <div ref={faqRef} className="space-y-6">
          {FAQ.map(({ q, a }) => (
            <Accordion key={q} q={q} a={a} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg,#FDC115 0%,#EE5F3C 100%)" }}
        />
        <div className="relative z-10 flex flex-col md:flex-row items-center
                        justify-between max-w-6xl mx-auto px-6 py-14 text-white gap-6">
          <h3 className="text-2xl md:text-3xl font-extrabold max-w-xl">
            Ready to live off the sun?
          </h3>
          <a
            href="/contact"
            className="inline-block bg-white text-[#EE5F3C] hover:text-[#FDC115]
                       font-semibold px-8 py-3 rounded-full shadow-lg
                       animate-pulse hover:animate-none"
          >
            Book free rooftop audit
          </a>
        </div>
      </section>
    </main>
  );
}

/* ────────────── Accordion ────────────── */
function Accordion({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const wrap = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!wrap.current) return;
    const target = open ? wrap.current.scrollHeight : 0;
    gsap.to(wrap.current, {
      height: target,
      opacity: open ? 1 : 0,
      duration: 0.4,
      ease: "power2.inOut",
    });
  }, [open]);

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen((p) => !p)}
        className="w-full flex items-center justify-between gap-4
                   px-6 py-4 text-left font-medium text-gray-800"
      >
        {q}
        {open ? <FiChevronUp /> : <FiChevronDown />}
      </button>
      <div ref={wrap} className="answer h-0 overflow-hidden px-6">
        <p className="py-4 text-sm text-gray-700">{a}</p>
      </div>
    </div>
  );
}
