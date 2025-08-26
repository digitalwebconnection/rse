/*************************************************************************
 *  IndustrialSolar.tsx  –  Rising Sun Electric
 *  Palette: linear-gradient(180deg, #FDC115 0%, #EE5F3C 100%)
 *  Stack  : React 18 • Tailwind CSS 3 • GSAP 3 + ScrollTrigger
 *************************************************************************/
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FiTrendingUp,
  FiShield,
  FiDollarSign,
  FiSun,
  FiCpu,
  FiMonitor,
  FiChevronDown,
  FiChevronUp,
} from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

/* ─── free-to-use media ─────────────────────────────────────────────── */
// const HERO_IMG =
  // "https://images.unsplash.com/photo-1597707893179-b4d69f76249c?auto=format&fit=crop&w=1600&q=60"; // Royalty‑free solar rooftop
const PLANT_IMG =
  "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8c29sYXJ8ZW58MHx8MHx8fDA%3D";
const MONITOR_IMG =
  "https://static.vecteezy.com/system/resources/thumbnails/046/370/505/small/solar-panels-and-wind-turbines-in-field-field-of-solar-panels-with-wind-turbines-green-nature-concept-photo.jpg";

/* ─── FAQ ───────────────────────────────────────────────────────────── */
const FAQ = [
  {
    q: "Will solar disrupt my factory’s power quality?",
    a: "Our grid-tied inverters feature active power-factor correction and anti-islanding, ensuring seamless integration with zero flicker or harmonics.",
  },
  {
    q: "What ROI can I expect?",
    a: "Most industrial rooftops achieve payback in 2-3 years with 80 % accelerated depreciation and 20-25 % IRR over 25 years.",
  },
  {
    q: "Can I finance the project off-balance-sheet?",
    a: "Yes — choose our OPEX / PPA model and pay only for the energy generated while we invest, operate, and maintain the plant.",
  },
];

/* ─── headline stats (automatic count-up) ───────────────────────────── */
const STATS = [
  { value: 40, label: "Avg. energy cost reduction" },
  { value: 2, label: "Year payback (with AD)" },
  { value: 25, label: "Years warranted performance" },
];

/* ==================================================================== */
export default function IndustrialSolar() {
  /* refs for GSAP groups */
  const heroBg = useRef<HTMLDivElement>(null);
  const heroTxt = useRef<HTMLDivElement>(null);
  const benefits = useRef<HTMLDivElement>(null);
  const arch = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  /* ── hero animation ─────────────────────────────────────────────── */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(heroBg.current, { scale: 1.12 }, { scale: 1, duration: 3 });
      gsap.from(heroTxt.current?.children || [], {
        opacity: 0,
        y: 50,
        stagger: 0.15,
        duration: 0.8,
      });
    });
    return () => ctx.revert();
  }, []);

  /* ── section reveals & counters ─────────────────────────────────── */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(benefits.current?.children || [], {
        opacity: 0,
        rotateY: 40,
        z: -40,
        duration: 0.8,
        stagger: 0.12,
        scrollTrigger: { trigger: benefits.current, start: "top 75%" },
      });

      gsap.from(arch.current?.children || [], {
        opacity: 0,
        y: 40,
        duration: 0.7,
        stagger: 0.12,
        scrollTrigger: { trigger: arch.current, start: "top 80%" },
      });

      statsRef.current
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
                onUpdate: () => {
                  el.textContent = `${Math.round(obj.v)}%`;
                },
              });
            },
          });
        });
    });
    return () => ctx.revert();
  }, []);

  /* ── JSX ────────────────────────────────────────────────────────── */
  return (
    <main className="space-y-32">
      {/* HERO */}
      <section
        ref={heroBg}
        className="relative h-[80vh] overflow-hidden bg-center bg-cover"
        style={{ backgroundImage: `url("https://visolindia.com/wp-content/uploads/2021/10/56024326_101.jpg")` }}
      >
        {/* overlay */}
        <div className="absolute inset-0 bg-black/40" />

        {/* hero content */}
        <div
          ref={heroTxt}
          className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Industrial Solar Solutions
          </h1>
          <p className="max-w-3xl text-lg md:text-2xl mb-8">
            Rising Sun Electric helps factories slash OPEX, boost ESG scores,
            and lock in stable power for 25 years.
          </p>
          {/* <a
            href="#benefits"
            className="px-8 py-3 rounded-full font-semibold text-white"
            style={{
              background: "linear-gradient(180deg,#FDC115 0%,#EE5F3C 100%)",
            }}
          >
            Explore Benefits
          </a> */}
        </div>
      </section>

      {/* BENEFITS */}
      <section id="benefits" className="max-w-6xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">
          Why Choose This Solution?
        </h2>
        <div
          ref={benefits}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 perspective-[1200px]"
        >
          {[
            {
              icon: FiDollarSign,
              title: "OPEX ↓",
              text: "Operating expenses (OPEX) can be reduced by switching to solar energy. Energy costs often account for 30-40% of a company's expenses.",
            },
            {
              icon: FiTrendingUp,
              title: "ESG & CSR",
              text: "Achieve Scope-2 targets and impress both investors and customers.",
            },
            {
              icon: FiShield,
              title: "Price Stability",
              text: "Protect yourself against unpredictable grid tariffs for decades.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="bg-white/30 backdrop-blur-lg p-10 rounded-2xl shadow-lg border border-white/40"
            >
              <div
                className="h-14 w-14 flex items-center justify-center rounded-xl text-white text-2xl mb-6"
                style={{
                  background: "linear-gradient(180deg,#FDC115 0%,#EE5F3C 100%)",
                }}
              >
                <Icon />
              </div>
              <h3 className="text-xl font-semibold mb-2">{title}</h3>
              <p className="text-gray-700 text-sm">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ARCHITECTURE */}
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">
          Solution Architecture
        </h2>
        <div ref={arch} className="grid md:grid-cols-2 gap-12 items-start">
          <img
            src={PLANT_IMG}
            alt="Industrial rooftop solar"
            className="w-full rounded-2xl shadow-lg object-cover"
          />
          <div className="space-y-8">
            {[
              {
                icon: FiSun,
                heading: "High-Efficiency PV Arrays",
                text: "Using TOPCon and Mono-PERC modules are suitable for trapezoidal or RCC roofs.",
              },
              {
                icon: FiCpu,
                heading: "String / Central Inverters",
                text: "Achieve up to 99% efficiency, offering anti-PID and reactive power support.",
              },
              {
                icon: FiMonitor,
                heading: "SCADA Monitoring",
                text: "Provides 24/7 analytics, string-level insights, and automated ticketing.",
              },
            ].map(({ icon: Icon, heading, text }) => (
              <div key={heading} className="flex gap-6">
                <div
                  className="h-12 w-12 flex items-center justify-center rounded-lg text-white text-xl"
                  style={{
                    background: "linear-gradient(180deg,#FDC115 0%,#EE5F3C 100%)",
                  }}
                >
                  <Icon />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">{heading}</h4>
                  <p className="text-sm text-gray-600">{text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MONITORING FEATURE */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-[1fr_1.2fr] gap-10 items-center">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-extrabold">
              Live Performance at Your Fingertips
            </h2>
            <p className="text-gray-700">
             Our IoT-powered SCADA system gives you instant, real-time data down to the string level. You can easily access key information such as generation metrics, performance ratio (PR), and system health through a simple dashboard. 
            </p>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 pt-2">
              <li>Automatic fault detection with ticketing and technician dispatch </li>
              <li>Monthly performance reports compared to P50 benchmarks </li>
              <li>Easy API integration with your ERP or energy management system</li>
            </ul>
          </div>
          <img
            src={MONITOR_IMG}
            alt="Solar monitoring dashboard"
            className="w-full rounded-2xl shadow-lg object-cover"
          />
        </div>
      </section>

      {/* IMPACT STATS */}
      <section
        ref={statsRef}
        className="max-w-6xl mx-auto px-4 grid sm:grid-cols-3 gap-10 text-center"
      >
        {STATS.map((s) => (
          <div key={s.label} className="space-y-1">
            <span
              data-val={s.value}
              className="block text-4xl md:text-5xl font-bold text-[#EE5F3C]"
            >
              0%
            </span>
            <p className="text-sm text-gray-700">{s.label}</p>
          </div>
        ))}
      </section>

      {/* FAQ */}
      <section className="max-w-5xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">
          Industrial Solar FAQ
        </h2>
        <div className="space-y-6">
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
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between max-w-6xl mx-auto px-6 py-14 text-white gap-6">
          <h3 className="text-2xl md:text-3xl font-extrabold max-w-xl">
            Power your plant with sunshine.
          </h3>
          <a
            href="/contact"
            className="bg-white text-[#EE5F3C] hover:text-[#FDC115] px-8 py-3 rounded-full font-semibold shadow-lg animate-pulse hover:animate-none">
            Request Industrial Audit
          </a>
        </div>
      </section>
    </main>
  );
}

/* ─── Accordion component ───────────────────────────────────────────── */
function Accordion({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      height: open ? "auto" : 0,
      opacity: open ? 1 : 0,
      duration: 0.4,
      ease: "power2.inOut",
    });
  }, [open]);

  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left text-gray-800 font-medium"
      >
        {q}
        {open ? <FiChevronUp /> : <FiChevronDown />}
      </button>
      <div ref={ref} className="px-6 pb-4 overflow-hidden">
        <p className="text-sm text-gray-700">{a}</p>
      </div>
    </div>
  );
}
