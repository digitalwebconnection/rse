/***********************************************************************
 *  ResidentialSolar.tsx   –  Rooftop-home PV landing (brand palette)
 **********************************************************************/
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FiHome,
  FiDollarSign,
  FiShield,
  FiTrendingUp,
  FiHeart,
  FiSun,
  FiBattery,
  FiZap,
  FiChevronDown,
  FiChevronUp,

} from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

/* — brand helpers — */
const GRADIENT = "linear-gradient(180deg,#FDC115 0%,#EE5F3C 100%)";
const brandBg   = "bg-[#EE5F3C]";
const brandText = "text-[#EE5F3C]";

/* — remote assets — */
// const HERO =
//   "https://cdn.coverr.co/videos/coverr-morning-drone-over-solar-homes-1602/1080p.mp4";
const ARRAY_IMG =
  "https://en-media.thebetterindia.com/uploads/2025/04/Mervin-Feature-image-2025-04-08T121831.465-1744094922.jpg";
const APP_IMG =
  "https://lumprodsta.blob.core.windows.net/prodcontainer/BlogsImage/How%20is%20Solar%20Energy%20Made.jpg";

/* — FAQ & ROI data … (unchanged) — */
const FAQ = [
  {
    q: "What subsidy can I claim?",
    a: "Under India’s national rooftop programme you get up to 40 % CFA on the first 3 kW and 20 % on the next 7 kW. We complete the portal application for you.",
  },
  {
    q: "Does solar work on rainy days?",
    a: "Yes—panels still generate 10-20 % of rated power under clouds. Over a year, generation is calculated on average irradiance.",
  },
  {
    q: "Can I add batteries later?",
    a: "Absolutely. Our hybrid-ready inverters let you drop-in Li-ion storage any time without rewiring.",
  },
];
const ROI = [
  { kw: 2, units: 280, savings: "₹2 800 / mo", pay: 4.5 },
  { kw: 3, units: 420, savings: "₹4 200 / mo", pay: 4 },
  { kw: 5, units: 700, savings: "₹7 000 / mo", pay: 3.5 },
];

export default function ResidentialSolar() {
  /* refs */
  const heroVid = useRef<HTMLVideoElement>(null);
  const heroTxt = useRef<HTMLDivElement>(null);
  const beneRef = useRef<HTMLDivElement>(null);
  const archRef = useRef<HTMLDivElement>(null);
  const caseRef = useRef<HTMLDivElement>(null) as React.RefObject<HTMLDivElement>;
  const roiRef  = useRef<HTMLDivElement>(null);

  /* hero zoom + text fade */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(heroVid.current, { scale: 1.15 }, { scale: 1, duration: 3 });
      gsap.from(heroTxt.current?.children || [], {
        y: 50,
        opacity: 0,
        stagger: .15,
        duration: .8,
      });
    });
    return () => ctx.revert();
  }, []);

  /* reveals & count-ups */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const fadeUp = (el: HTMLElement | null) =>
        el &&
        gsap.from(el.children, {
          y: 40,
          opacity: 0,
          stagger: .12,
          duration: .7,
          scrollTrigger: { trigger: el, start: "top 80%" },
        });

      fadeUp(beneRef.current);
      fadeUp(archRef.current);
      fadeUp(caseRef.current);

      roiRef.current?.querySelectorAll("[data-val]").forEach((el) =>
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          once: true,
          onEnter: () => {
            const end = +(el as HTMLElement).dataset.val!;
            const o = { v: 0 };
            gsap.to(o, {
              v: end,
              duration: 2,
              onUpdate: () => {
                el.textContent = end % 1 === 0 ? o.v.toString() : o.v.toFixed(1);
              },
            });
          },
        })
      );
    });
    return () => ctx.revert();
  }, []);

  /* slider state */
  // const [slide, setSlide] = useState(0);

  return (
    <main className="space-y-32">
      {/* HERO */}
      <section className="relative h-[80vh] overflow-hidden">
        <img
          src="https://www.recare.in/default/1685776750.jpg"
          alt="slide"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div
          ref={heroTxt}
          className="relative z-10 flex flex-col items-center justify-center h-full text-center text-white px-4"
        >
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4">
            Solar for Every Home
          </h1>
          <p className="max-w-3xl text-lg md:text-2xl mb-8">
            Own your power, slash bills, and live sustainably—one rooftop at a time.
          </p>
          <a
            href="#benefits"
            className="px-8 py-3 rounded-full font-semibold transition text-white"
            style={{ background: GRADIENT }}
          >
            Discover Benefits
          </a>
        </div>
      </section>

      {/* BENEFITS */}
      <section id="benefits" className="max-w-6xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">
          Why Homeowners Choose Us
        </h2>
        <div ref={beneRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 ">
          {[
            {
              icon: FiDollarSign,
              title: "Save on Bills ",
              txt: "You can reduce your monthly electricity bills by up to 90%. - ",
            },
            {
              icon: FiTrendingUp,
              title: "Increase Property Value",
              txt: "Homes with solar energy systems sell for an average of 3-5% more. ",
            },
            {
              icon: FiShield,
              title: "Fixed Energy Rates",
              txt: "Enjoy free energy for 25 years.",
            },
            {
              icon: FiHeart,
              title: " Go Green ",
              txt: "You can offset around 4 tons of CO₂ each year, which is like planting 180 trees. - ",
            },
            {
              icon: FiBattery,
              title: "Prepare for the Future",
              txt: "Our inverters are ready for hybrid systems and future battery storage. ",
            },
            {
              icon: FiHome,
              title: "Stylish Design",
              txt: "We offer low-profile mounting for a sleek appearance on your roof.",
            },
          ].map(({ icon: Icon, title, txt }) => (
            <article
              key={title}
              className="bg-white/30 backdrop-blur-lg p-8 rounded-2xl shadow-lg border border-white/40 "
            >
              <div
                className={`${brandBg} h-12 w-12 flex items-center justify-center rounded-xl text-white text-xl mb-6 `}
              >
                <Icon />
              </div>
              <h3 className="font-semibold mb-2">{title}</h3>
              <p className="text-sm text-gray-700">{txt}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ARCHITECTURE */}
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">
         Process Breakdown
        </h2>
        <div ref={archRef} className="grid md:grid-cols-2 gap-12 items-start">
          <img
            src={ARRAY_IMG}
            alt="Rooftop solar array"
            className="w-full rounded-2xl shadow-lg object-cover"
          />
          <div className="space-y-8">
            {[
              {
                icon: FiSun,
                hd: "Top-Quality Solar Panels  ",
                tx: "We provide high-efficiency, mono-perc solar panels that come with a 25-year warranty on their output.",
              },
              {
                icon: FiZap,
                hd: "Smart Inverter",
                tx: "Our inverter operates at 98% efficiency and allows you to monitor your system through an app.",
              },
              {
                icon: FiBattery,
                hd: "Optional Battery Storage",
                tx: "You can add battery backup later without having to rewiring your system.",
              },
            ].map(({ icon: Icon, hd, tx }) => (
              <div key={hd} className="flex gap-6">
                <div
                  className={`${brandBg}/90 h-12 w-12 flex items-center justify-center rounded-lg text-white text-xl`}
                >
                  <Icon />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">{hd}</h4>
                  <p className="text-sm text-gray-600">{tx}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* APP FEATURE */}
      <section className="max-w-6xl mx-auto px-4">
        <div className="grid md:grid-cols-[1.2fr_1fr] gap-10 items-center">
          <img
            src={APP_IMG}
            alt="Mobile monitoring app"
            className="w-full rounded-2xl shadow-lg object-cover"
          />
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-extrabold">
              Monitor from Anywhere
            </h2>
            <p className="text-gray-700">
             You canstayy connected to your solar system on the go. Our free mobile app lets you track energy generation, cost savings, and environmental impact—live and in real time.
            </p>
            <ul className="list-disc list-inside text-sm text-gray-700 space-y-1 pt-2">
              <li>Instant fault alerts for quick response</li>
              <li>Automated month-end performance reports</li>
              <li>Voice control via Google Assistant & Alexa</li>
            </ul>
          </div>
        </div>
      </section>

      {/* CASE STUDIES */}
      {/* <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">
          Happy Solar Homes
        </h2>
        <Slider slides={CASES} idx={slide} setIdx={setSlide} caseRef={caseRef} />
      </section> */}

      {/* ROI TABLE */}
      <section className="max-w-5xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">
          Savings Snapshot
        </h2>
        <div ref={roiRef} className="overflow-x-auto">
          <table className="min-w-[620px] w-full text-left border-collapse">
            <thead>
              <tr className="uppercase text-sm text-gray-500">
                <th className="pb-3">Size (kW)</th>
                <th className="pb-3">Units / Yr</th>
                <th className="pb-3">Monthly Saving</th>
                <th className="pb-3">Payback (yrs)</th>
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
                  <td className="py-4">{r.savings}</td>
                  <td data-val={r.pay} className="py-4">
                    0
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-500 mt-3">
          *Assumes 4 units/kW/day generation & ₹8/unit tariff. Indicative only.
        </p>
      </section>

      {/* FAQ */}
      <section className="max-w-5xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">
          Residential Solar FAQ
        </h2>
        <div className="space-y-6">
          {FAQ.map((f) => (
            <Accordion key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0" style={{ background: GRADIENT }} />
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-14 flex flex-col
                        md:flex-row items-center justify-between gap-6 text-white">
          <h3 className="text-2xl md:text-3xl font-extrabold max-w-xl">
            Join 10 000+ Indian households saving with sunshine.
          </h3>
          <a
            href="/contact"
            className={`bg-white ${brandText} hover:text-[#EE5F3C]/90
                       px-8 py-3 rounded-full font-semibold shadow-lg
                       animate-pulse hover:animate-none`}
          >
            Get Free Quote
          </a>
        </div>
      </section>
    </main>
  );
}

/* ── helpers ───────────────────────────────────────────────────────────*/
function Accordion({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    gsap.to(ref.current, {
      height: open ? "auto" : 0,
      opacity: open ? 1 : 0,
      duration: .4,
      ease: "power2.inOut",
    });
  }, [open]);
  return (
    <div className="border border-gray-200 rounded-xl overflow-hidden">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 px-6 py-4
                   text-left font-medium text-gray-800"
      >
        {q} {open ? <FiChevronUp /> : <FiChevronDown />}
      </button>
      <div ref={ref} className="px-6 pb-4 overflow-hidden">
        <p className="text-sm text-gray-700">{a}</p>
      </div>
    </div>
  );
}


