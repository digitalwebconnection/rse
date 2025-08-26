/**********************************************************************
  OnGridSolar.tsx  –  Rising Sun Electric
  • Hero now shows (imported) JPEG background
  • No unused refs or icons
  • Accordion animates height ⇄ 0 correctly
**********************************************************************/
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FiDollarSign,
  FiRepeat,
  FiTrendingUp,
  FiSun,
  FiZap,
  FiMonitor,
  FiGrid,
  FiChevronDown,
  FiChevronUp,
} from "react-icons/fi";

/* Bundler-safe asset import */
import heroImg from "../../assets/12.jpg";

gsap.registerPlugin(ScrollTrigger);

/* ────────────── Static data ────────────── */
const FAQ = [
  {
    q: "What is an on-grid solar system?",
    a: "An on-grid solar panel system is attached to the government electricity grid and supplies power directly to your home or business.",
  },
  {
    q: "Will I still get electricity if the grid goes down?",
    a: "No, on-grid systems shut down during a power cut for safety reasons. You’ll need batteries or a hybrid system for backup.",
  },
  {
    q: "Do I need batteries with an on-grid system?",
    a: "No, on-grid systems work without batteries, making them more affordable and easier to maintain.",
  },
];

const SIZES = [
  { kw: 3,  units: 12, savings: "₹4 000 – 5 000 / mo" },
  { kw: 5,  units: 20, savings: "₹7 000 – 8 000 / mo" },
  { kw: 8,  units: 32, savings: "₹11 000 – 13 000 / mo" },
  { kw: 10, units: 40, savings: "₹14 000 – 16 000 / mo" },
];

/* ────────────── Component ────────────── */
export default function OnGridSolar() {
  const heroTxt    = useRef<HTMLDivElement>(null);
  const benefitRef = useRef<HTMLDivElement>(null);
  const compRef    = useRef<HTMLDivElement>(null);
  const tableRef   = useRef<HTMLTableElement>(null);

  /* GSAP animations */
  useEffect(() => {
    const ctx = gsap.context(() => {
      /* hero fade-up */
      gsap.from(heroTxt.current?.children || [], {
        opacity: 0,
        y: 50,
        stagger: 0.15,
        duration: 0.8,
      });

      /* benefits cards */
      gsap.from(benefitRef.current?.children || [], {
        opacity: 0,
        y: 40,
        rotateX: 20,
        stagger: 0.12,
        duration: 0.7,
        scrollTrigger: { trigger: benefitRef.current, start: "top 80%" },
      });

      /* component cards */
      gsap.from(compRef.current?.children || [], {
        opacity: 0,
        y: 40,
        rotateY: 20,
        stagger: 0.12,
        duration: 0.7,
        scrollTrigger: { trigger: compRef.current, start: "top 80%" },
      });

      /* savings table count-up */
      tableRef.current
        ?.querySelectorAll("[data-val]")
        .forEach((el) => {
          const end = +el.getAttribute("data-val")!;
          ScrollTrigger.create({
            trigger: el,
            start: "top 90%",
            once: true,
            onEnter: () => {
              const obj = { v: 0 };
              gsap.to(obj, {
                v: end,
                duration: 2,
                onUpdate: () => { el.textContent = obj.v.toString(); },
              });
            },
          });
        });
    });
    return () => ctx.revert();
  }, []);

  /* ────────────── JSX ────────────── */
  return (
    <main className="space-y-32">
      {/* HERO */}
      <section
        className="relative h-[80vh] overflow-hidden"
        style={{ background: `url(${heroImg}) center/cover no-repeat` }}
      >
        <div className="absolute inset-0 bg-black/40" />
        <div
          ref={heroTxt}
          className="relative z-10 flex flex-col items-center justify-center
                     h-full text-center text-white px-4"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            On-grid solar panel
          </h1>
          <p className="max-w-2xl text-lg md:text-2xl mb-8">
            Get Maximum Savings with Adani On-Grid Solar
          </p>
          <a
            href="#savings"
            className="bg-gradient-to-r from-blue-600 via-orange-500 to-yellow-400
                       hover:from-blue-700 hover:via-orange-600 hover:to-yellow-500
                       px-8 py-3 rounded-full font-semibold transition"
          >
            Calculate Savings
          </a>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">
          Get Maximum Savings with Adani On-Grid Solar
        </h2>
        <div ref={benefitRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {[
            {
              icon: FiDollarSign,
              title: "Saves Electricity Bills",
              text: "Generate your own electricity and lower monthly power bills significantly.",
            },
            {
              icon: FiRepeat,
              title: "Net Metering Benefit",
              text: "Sell the extra electricity to the grid and earn credits on your bill.",
            },
            {
              icon: FiTrendingUp,
              title: "No Battery Required",
              text: "Works without batteries, saving maintenance cost and space at home or business.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="bg-white/40 backdrop-blur-md p-10 rounded-2xl
                         shadow-lg border border-white/30"
            >
              <div className="h-14 w-14 flex items-center justify-center rounded-xl
                              bg-gradient-to-tr from-orange-600 via-orange-500 to-yellow-400
                              text-white text-2xl mb-6">
                <Icon />
              </div>
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-gray-700 text-sm">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* COMPONENTS */}
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">
            Core Components of an On-Grid Solar System
        </h2>
        <div ref={compRef} className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: FiSun,     title: "Mounting Structure",    desc: "Strong aluminium or galvanized iron frames to hold panels securely." },
            { icon: FiGrid,    title: "DCDB (DC Distribution Box)", desc: "Protects and manages the DC side wiring and connections." },
            { icon: FiMonitor, title: "ACDB (AC Distribution Box)",   desc: "Protects and manages the AC side wiring before feeding into the grid." },
            { icon: FiZap,     title: "Earthing Kit",       desc: "Ensures safety by grounding the entire solar system" },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="bg-white p-8 rounded-2xl shadow-md">
              <div className="h-12 w-12 flex items-center justify-center rounded-lg
                              bg-gradient-to-tr from-orange-600 via-orange-500 to-yellow-400
                              text-white text-xl mb-4">
                <Icon />
              </div>
              <h4 className="font-semibold mb-1">{title}</h4>
              <p className="text-sm text-gray-600">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* SAVINGS TABLE */}
      <section id="savings" className="max-w-5xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">
          Monthly Savings Snapshot
        </h2>
        <div className="overflow-x-auto">
          <table ref={tableRef} className="min-w-[640px] w-full text-left border-collapse">
            <thead>
              <tr className="text-sm uppercase text-gray-500">
                <th className="pb-3">Size (kW)</th>
                <th className="pb-3">Units / Mo*</th>
                <th className="pb-3">Bill Saving</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {SIZES.map(({ kw, units, savings }) => (
                <tr key={kw} className="text-sm">
                  <td className="py-4 font-semibold text-orange-600">{kw}</td>
                  <td data-val={units} className="py-4 font-semibold text-orange-600">0</td>
                  <td className="py-4">{savings}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 mt-4">
          *Generation assumes 4 kWh/kW/day under Mumbai irradiance.
        </p>
      </section>

      {/* FAQ */}
      <section className="max-w-5xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">
          On-grid solar page
        </h2>
        <div className="space-y-6">
          {FAQ.map(({ q, a }) => (
            <Accordion key={q} q={q} a={a} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r
                        from-orange-600 via-orange-500 to-yellow-400" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-14
                        flex flex-col md:flex-row items-center justify-between
                        gap-6 text-white">
          <h3 className="text-2xl md:text-3xl font-extrabold max-w-xl">
            Start saving from Day 1
          </h3>
          <a
            href="/contact"
            className="bg-white text-blue-700 hover:text-orange-600
                       px-8 py-3 rounded-full font-semibold shadow-lg
                       animate-pulse hover:animate-none"
          >
            Get Free Quote
          </a>
        </div>
      </section>
    </main>
  );
}

/* ────────────── Accordion helper ────────────── */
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
        className="w-full flex items-center justify-between gap-4 px-6 py-4
                   text-left text-gray-800 font-medium"
      >
        {q}
        {open ? <FiChevronUp /> : <FiChevronDown />}
      </button>
      <div ref={wrap} className="h-0 overflow-hidden px-6">
        <p className="py-4 text-sm text-gray-700">{a}</p>
      </div>
    </div>
  );
}
