/*************************************************************************
 *  AboutUs.tsx  –  Rising Sun Electric
 *  Fully typed, GSAP-animated, TypeScript-clean (July 2025)
 *************************************************************************/
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FiSun,
  FiZap,
  FiWind,
  FiDroplet,
  FiTrendingUp,
  FiShield,
  // FaLinkedin, FaEnvelope –- uncomment when links available
} from "react-icons/fi";
import herostion from "../../src/assets/18.jpg"; // Example image, replace with actual import if needed

gsap.registerPlugin(ScrollTrigger);

/* -------------------------------------------------------------------------- */
/*  Assets                                                                    */
/* -------------------------------------------------------------------------- */
// Resolve local image via Vite / Next import semantics
// const HERO = new URL("../assets/DJI_0420.JPG", import.meta.url).href;
const HQ =
  "https://images.unsplash.com/photo-1542744094-3a31f272c490?auto=format&fit=crop&w=1200&q=80";

/* -------------------------------------------------------------------------- */
/*  Static content                                                            */
/* -------------------------------------------------------------------------- */
const MILESTONES = [
  { year: 2009, text: "Rising Sun Electric founded in Mumbai as a rooftop-solar EPC." },
  { year: 2014, text: "First 100 MW of cumulative solar capacity delivered." },
  { year: 2018, text: "Expanded into commercial & industrial megawatt-scale projects." },
  { year: 2021, text: "Launched in-house IoT SCADA & hybrid-storage solutions." },
  { year: 2024, text: "Surpassed 900 MW installs and 15 000+ satisfied customers." },
];

const SERVICES = [
  { icon: FiSun, title: "On-Grid Solar", desc: "Use solar energy and stay connected to the grid to save on bills and sell excess power." },
  { icon: FiZap, title: "Off-Grid Solar", desc: "Enjoy energy independence with reliable off-grid systems." },
  { icon: FiWind, title: "Solar EPC", desc: "Complete solar installation solutions with quality and timeliness." },
  { icon: FiDroplet, title: "Sustainable Building Solutions", desc: "Add solar and energy-saving features to reduce costs and enhance sustainability." },
  { icon: FiTrendingUp, title: "Rooftop Solar", desc: "Convert rooftops into energy sources, lowering bills and supporting a greener space." },
  { icon: FiShield, title: "Green Building Integration", desc: "Incorporate solar for better efficiency and green certification." },
];

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */
export default function AboutUs() {
  /* -----------------------------  Refs  ---------------------------------- */
  const heroTxt = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const tlWrap = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLSpanElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const servicesRef = useRef<HTMLDivElement>(null);

  /* -----------------------------  GSAP  ---------------------------------- */
  useEffect(() => {
    const ctx = gsap.context(() => {
      /* hero */
      gsap.from(heroTxt.current?.children || [], {
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 0.8,
      });

      /* “Who we are” block */
      gsap.from(storyRef.current, {
        opacity: 0,
        y: 60,
        duration: 0.8,
        scrollTrigger: { trigger: storyRef.current, start: "top 85%" },
      });

      /* timeline items */
      itemRefs.current.forEach((el) => {
        if (!el) return;
        gsap.to(el, {
          x: 0,
          opacity: 1,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 85%" },
        });
      });

      /* progress bar */
      ScrollTrigger.create({
        trigger: tlWrap.current,
        start: "top 85%",
        end: "bottom 15%",
        scrub: true,
        onUpdate: (self) =>
          gsap.to(progressRef.current, {
            height: `${self.progress * 100}%`,
            duration: 0.1,
            ease: "none",
          }),
      });

      /* services grid */
      gsap.from(servicesRef.current?.children || [], {
        opacity: 0,
        y: 30,
        stagger: 0.1,
        duration: 0.6,
        scrollTrigger: { trigger: servicesRef.current, start: "top 80%" },
      });
    });
    return () => ctx.revert();
  }, []);

  /* ---------------------------  Leadership  ------------------------------ */
  interface TeamMember {
    name: string;
    title: string;
    description: string;
    image: string;
  }

  const teamMembers: TeamMember[] = [
    {
      name: "Sahil Doshi",
      title: "Managing Director",
      image: "https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740",
      description: "My goal is to create sustainable change. I focus on delivering value and safety in every project, ensuring a lasting impact for our clients and communities",
    },
    {
      name: "Jimit Shahi",
      title: "CTO & Smart Energy Analyst",
      image: "https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740",
      description: "I lead efforts to improve our solar solutions with new technologies. I aim to make clean energy smarter, more efficient, and available for every building we serve. This work helps create a greener and more sustainable future.",
    },
  ];

  /* -----------------------------  JSX  ----------------------------------- */
  return (
    <main className="space-y-32">
      {/* ------------------------------------------------- HERO */}
      <section
        className="relative h-[70vh] flex items-center justify-center text-center text-white"
        style={{ background: `url(${herostion}) center/cover no-repeat` }}
      >
        <div className="absolute inset-0 bg-black/50" />
        <div ref={heroTxt} className="relative z-10 space-y-4 px-4">
          <h1 className="text-4xl md:text-6xl font-extrabold">Rising Sun Electric</h1>
          <p className="max-w-2xl mx-auto text-lg md:text-2xl">
            15&nbsp;years&nbsp;·&nbsp;900&nbsp;MW installed&nbsp;·&nbsp;15 000+ customers
          </p>
        </div>
      </section>

      {/* --------------------------------------------- WHO WE ARE */}
      <section className="max-w-6xl mx-auto px-4">
        <div ref={storyRef} className="grid md:grid-cols-[1fr_1.2fr] gap-12 items-center">
          <img src={HQ} alt="Company HQ" className="rounded-2xl shadow-lg" />
          <div className="space-y-4">
            <h2 className="text-3xl md:text-4xl font-extrabold">Who We Are</h2>
            <p className="text-gray-700">
              Rising Sun Electric is Mumbai's top rooftop solar EPC company, which provides tailored solar solutions for industries, businesses, and homes. With end-to-end engineering, procurement, and construction expertise, Rising Sun Electric helps businesses and homes make a transition to clean, reliable, and affordable energy.
              Mission
            </p>
            <p className="text-sm text-gray-600">
              <strong>Mission— </strong>Our mission is to provide clean and green energy that's affordable and available to all. We aim to provide sustainable solar solutions that decrease power costs, minimize carbon footprints, and provide long-term value to customers, employees, and communities all over city.
              <br />
              <strong>Vision — </strong>Our aim is to spur India towards renewable energy adoption and a healthier, greener future. We strive to be a force for reducing carbon emissions all over the world and ensuring there's a sustainable future for future generations.
            </p>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------- TIMELINE */}
      <section className="max-w-5xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">Our Journey</h2>
        <div ref={tlWrap} className="relative">
          {/* static track */}
          <span className="absolute left-4 top-0 h-full w-px bg-gray-300" />
          {/* animated progress bar */}
          <span ref={progressRef} className="absolute left-4 top-0 h-0 w-px bg-orange-600 origin-top" />
          <ul className="space-y-10">
            {MILESTONES.map(({ year, text }, i) => (
              <li
                key={year}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                className="pl-12 relative opacity-0 translate-x-8"
              >
                <span className="absolute left-0 top-1.5 h-3 w-3 rounded-full bg-orange-600" />
                <h3 className="font-semibold">{year}</h3>
                <p className="text-sm text-gray-700">{text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------- SERVICES */}
      <section className="max-w-6xl mx-auto px-4">
        <h2 className="text-center text-3xl md:text-4xl font-extrabold mb-14">What We Do</h2>
        <div ref={servicesRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {SERVICES.map(({ icon: Icon, title, desc }) => (
            <article
              key={title}
              className="bg-white/30 backdrop-blur-lg p-8 rounded-2xl shadow-lg border border-white/40"
            >
              <div
                className="h-12 w-12 flex items-center justify-center rounded-xl text-xl mb-6
                           bg-gradient-to-tr from-orange-600 via-orange-500 to-yellow-400 text-white"
              >
                <Icon />
              </div>
              <h3 className="font-semibold mb-1">{title}</h3>
              <p className="text-sm text-gray-700">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------- LEADERSHIP */}
      <section className="py-12 bg-gray-50">
        <div className="px-4 mx-auto max-w-7xl sm:px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-center mb-12 bg-gradient-to-b from-[#FDC115] to-[#EE5F3C] bg-clip-text text-transparent">
            Our Leadership
          </h2>

          <div className="grid gap-10 md:grid-cols-2 sm:grid-cols-2">
            {teamMembers.map((member) => (
              <div
                key={member.name}
                className="p-6 transition-all duration-300 bg-white shadow-lg rounded-xl hover:shadow-2xl"
              >
                <div className="flex flex-col items-center text-center">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-24 h-24 mb-4 border-2 border-orange-400 rounded-full shadow-md"
                  />
                  <h3 className="text-xl font-semibold bg-gradient-to-b from-[#FDC115] to-[#EE5F3C] bg-clip-text text-transparent">
                    {member.name}
                  </h3>
                  <p className="mb-3 text-sm font-medium text-gray-600">{member.title}</p>
                  <p className="mb-4 text-sm text-gray-600">{member.description}</p>
                  {/* Social icons could go here */}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------- CTA */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-orange-600 via-orange-500 to-yellow-400" />
        <div className="relative z-10 max-w-6xl mx-auto px-6 py-14 flex flex-col md:flex-row items-center justify-between gap-6 text-white">
          <h3 className="text-2xl md:text-3xl font-extrabold max-w-xl">
            Ready to join the solar revolution?
          </h3>
          <a
            href="/contact"
            className="bg-white text-orange-700 hover:text-orange-600 px-8 py-3 rounded-full font-semibold shadow-lg animate-pulse hover:animate-none"
          >
            Talk to our team
          </a>
        </div>
      </section>
    </main>
  );
}
