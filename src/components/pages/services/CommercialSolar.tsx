import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FiDollarSign,
  FiTrendingUp,
  FiShield,
  FiGlobe,
  FiClock,
  FiStar,
  FiZap,
  FiLayers,
  FiChevronDown,
  FiChevronUp,

} from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

/* — free stock assets — */
// const HERO =
//   "https://cdn.coverr.co/videos/coverr-commercial-rooftop-panels-9622/1080p.mp4";


/* FAQ */
const FAQ = [
  {
    q: "Do I need DISCOM permissions for rooftop export?",
    a: "Yes. We manage the entire liaisoning cycle—application, metering, synchronisation certificate—so you stay hands-off.",
  },
  {
    q: "What if I vacate the property before 25 years?",
    a: "With our transfer-in-place clause you can pass the asset (or PPA) to the next occupant, or we’ll relocate at nominal cost.",
  },
  {
    q: "Will solar add structural load to my RCC slab?",
    a: "A 1 kW array adds ≈12 kg/m²—well below the design reserve of most commercial roofs. We provide a third-party structural vetting report.",
  },
];

/* ROI table rows */
const ROI = [
  { kw: 50, units: 70_000, capex: 28, pay: 4 },
  { kw: 100, units: 140_000, capex: 55, pay: 3.5 },
  { kw: 200, units: 280_000, capex: 105, pay: 3 },
];

export default function CommercialSolar() {
  /* refs for GSAP */
  const heroVid = useRef<HTMLVideoElement>(null);
  const heroTxt = useRef<HTMLDivElement>(null);
  const benefits = useRef<HTMLDivElement>(null);
  const finance = useRef<HTMLDivElement>(null);
  const casesRef = useRef<HTMLDivElement>(null);
  const roiRef = useRef<HTMLDivElement>(null);

  /* hero animation */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(heroVid.current, { scale: 1.15 }, { scale: 1, duration: 3 });
      gsap.from(heroTxt.current?.children || [], {
        opacity: 0,
        y: 50,
        stagger: 0.15,
        duration: 0.8,
      });
    });
    return () => ctx.revert();
  }, []);

  /* reveal sequences */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const fadeUp = (el: HTMLElement | null, stagger = 0.12) =>
        el &&
        gsap.from(el.children, {
          opacity: 0,
          y: 40,
          stagger,
          duration: 0.7,
          scrollTrigger: { trigger: el, start: "top 80%" },
        });

      fadeUp(benefits.current, 0.12);
      fadeUp(finance.current, 0.15);
      fadeUp(casesRef.current, 0.2);

      roiRef.current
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
                onUpdate: () => {
                  el.textContent = obj.v.toLocaleString();
                },
              });
            },
          })
        );
    });
    return () => ctx.revert();
  }, []);

  /* case-study slider */
  // const [idx, setIdx] = useState(0);

  /* helpers for brand colours */
  const GRADIENT = "linear-gradient(180deg,#FDC115 0%,#EE5F3C 100%)";
  const brandBg = "bg-[#EE5F3C]";
  const brandText = "text-[#EE5F3C]";

  return (
    <main className="space-y-32">
      {/* HERO */}
      <section className="relative h-[80vh] overflow-hidden">
        <img
          src="https://enerparc.in/wp-content/uploads/2024/08/div.overlay-2.webp"
          alt="slide"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div
          ref={heroTxt}
          className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Commercial Solar Solutions
          </h1>
          <p className="max-w-3xl text-lg md:text-2xl mb-8">
            For malls, offices &amp; hospitality—unlock predictable energy
            savings and sustainability leadership.
          </p>
          <a
            href="#finance"
            className="px-8 py-3 rounded-full font-semibold transition text-white bg-gradient-brand"
          >
            Compare Financing
          </a>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">
          Why Go Solar for Your Business?
        </h2>
        <div
          ref={benefits}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {[
            {
              icon: FiDollarSign,
              title: "Lower Operating Expenses",
              text: "Reduce daytime electricity costs by up to 60%.",
            },
            {
              icon: FiTrendingUp,
              title: "Future-Proof",
              text: "Protect your business against rising grid tariffs.",
            },
            {
              icon: FiShield,
              title: "Energy Security",
              text: "Optional battery backup is available for critical loads.",
            },
            {
              icon: FiGlobe,
              title: "Green Branding",
              text: "Enhance your corporate social responsibility (CSR) initiatives and attract eco-conscious customers.",
            },
            {
              icon: FiClock,
              title: "Fast Return on Investment",
              text: "Expect a typical ROI of 3 to 4 years for commercial rooftops.",
            },
            {
              icon: FiStar,
              title: "Tax Benefits",
              text: "Take advantage of accelerated depreciation and GST credits.",
            },
          ].map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="bg-white/30 backdrop-blur-lg p-8 rounded-2xl shadow-lg border border-white/40"
            >
              <div
                className={`${brandBg} h-12 w-12 flex items-center justify-center rounded-xl text-white text-xl mb-6`}
              >
                <Icon />
              </div>
              <h3 className="text-lg font-semibold mb-2">{title}</h3>
              <p className="text-gray-700 text-sm">{text}</p>
            </article>
          ))}
        </div>
      </section>

      {/* FINANCING */}
      <section id="finance" className="max-w-6xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">
          Financing Models
        </h2>
        <div ref={finance} className="grid md:grid-cols-2 gap-10">
          {[
            {
              title: "CapEx (Ownership)",
              icon: FiLayers,
              bullets: [
                "You invest upfront, own the asset.",
                "Claim 40 % ACC depreciation in Y1 (India).",
                "Highest IRR over asset life.",
              ],
            },
            {
              title: "OPEX / PPA (Pay-as-You-Save)",
              icon: FiZap,
              bullets: [
                "₹0 CapEx—pay only for energy generated.",
                "Tariff 30-50 % lower than grid.",
                "Off-balance-sheet accounting.",
              ],
            },
          ].map(({ title, icon: Icon, bullets }) => (
            <div
              key={title}
              className="bg-white p-10 rounded-2xl shadow-md border border-gray-100"
            >
              <div
                className={`${brandBg} h-14 w-14 flex items-center justify-center rounded-xl text-white text-2xl mb-6`}
              >
                <Icon />
              </div>
              <h3 className="text-xl font-semibold mb-4">{title}</h3>
              <ul className="list-disc list-inside space-y-1 text-sm text-gray-700">
                {bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* CASE STUDIES */}
      {/* <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">
          Case Studies
        </h2>
        <div className="relative">
       
          <div ref={casesRef} className="overflow-hidden rounded-2xl shadow-lg">
            {CASES.map((c, i) => (
              <img
                key={c.title}
                src={c.img}
                alt={c.title}
                style={{ transform: `translateX(${100 * (i - idx)}%)` }}
                className="w-full h-[380px] object-cover transition-transform duration-700"
              />
            ))}
          </div>
       
          <div className="mt-6 text-center space-y-1">
            <h3 className="font-semibold">{CASES[idx].title}</h3>
            <p className="text-sm text-gray-700">{CASES[idx].blurb}</p>
          </div>
         
          <button
            aria-label="Previous case study"
            title="Previous case study"
            className="absolute left-0 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white p-3 rounded-full shadow-md"
            onClick={() => setIdx((idx - 1 + CASES.length) % CASES.length)}
          >
            <FiArrowLeft />
          </button>
          <button
            aria-label="Next case study"
            title="Next case study"
            className="absolute right-0 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white p-3 rounded-full shadow-md"
            onClick={() => setIdx((idx + 1) % CASES.length)}
          >
            <FiArrowRight />
          </button>
        </div>
      </section> */}

      {/* ROI TABLE */}
      <section className="max-w-5xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">
          Projected Returns
        </h2>
        <div ref={roiRef} className="overflow-x-auto">
          <table className="min-w-[680px] w-full text-left border-collapse">
            <thead>
              <tr className="uppercase text-sm text-gray-500">
                <th className="pb-3">System Size (kW)</th>
                <th className="pb-3">Units / Year</th>
                <th className="pb-3">CapEx (₹ lakh)</th>
                <th className="pb-3">Payback (years)</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {ROI.map((r) => (
                <tr key={r.kw} className="text-sm">
                  <td className="py-4 font-semibold">{r.kw}</td>
                  <td
                    data-val={r.units}
                    className={`py-4 font-semibold ${brandText}`}
                  >
                    0
                  </td>
                  <td data-val={r.capex} className="py-4">
                    0
                  </td>
                  <td data-val={r.pay} className="py-4">
                    0
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 mt-3">
          *Assumes 5.2 kWh/kW/day generation &amp; ₹9/unit tariff. Figures
          indicative.
        </p>
      </section>

      {/* FAQ */}
      <section className="max-w-5xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">
          Commercial Solar FAQ
        </h2>
        <div className="space-y-6">
          {FAQ.map(({ q, a }) => (
            <Accordion key={q} q={q} a={a} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: GRADIENT }} />
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-14 flex flex-col md:flex-row items-center justify-between gap-6 text-white">
          <h3 className="text-2xl md:text-3xl font-extrabold max-w-xl">
            Ready to power your business with the sun?
          </h3>
          <a
            href="/contact"
            className={`bg-white ${brandText} hover:text-[#EE5F3C]/90 px-8 py-3 rounded-full font-semibold shadow-lg animate-pulse hover:animate-none`}
          >
            Book Free Site Study
          </a>
        </div>
      </section>
    </main>
  );
}

/* ---------------------------------------------------------- */
/* FAQ accordion                                              */
/* ---------------------------------------------------------- */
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
        className="w-full flex items-center justify-between text-left gap-4 px-6 py-4 font-medium text-gray-800"
        onClick={() => setOpen(!open)}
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
