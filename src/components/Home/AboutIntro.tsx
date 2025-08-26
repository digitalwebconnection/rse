import { useEffect, useRef, useState } from "react";
import Modal from "react-modal";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiPlay, FiX } from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

/* — remote media — */
const TEAM_IMG =
  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1600&q=80";
const DOT_GLOBE =
  "https://raw.githubusercontent.com/ghosh/uiGradients/master/public/images/dotted-globe.svg";
const INTRO_VIDEO =
  "https://cdn.coverr.co/videos/coverr-solar-panels-3061/1080p.mp4";

/* — animated counters — */
const STATS = [
  { end: 900, label: "MW installed" },
  { end: 15000, label: "Happy customers" },
  { end: 11, label: "States served" },
  { end: 500, label: "Skilled team-mates" },
];

/* — team cards — */
interface TeamMember {
  name: string;
  title: string;
  description: string;
  imageUrl: string;
}

const members: TeamMember[] = [
  {
    name: "Sahil Doshi",
    title: "Managing Director",
    description:
      "My goal is to create sustainable change. I focus on delivering value and safety in every project, ensuring a lasting impact for our clients and communities",
    imageUrl: "https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740",
  },
  {
    name: "Jimit Shahi",
    title: "CTO & Smart Energy Analyst",
    description:
      "I lead efforts to improve our solar solutions with new technologies. I aim to make clean energy smarter, more efficient, and available for every building we serve. This work helps create a greener and more sustainable future.",
    imageUrl: "https://img.freepik.com/free-vector/blue-circle-with-white-user_78370-4707.jpg?semt=ais_hybrid&w=740",
  },
];

/* attach modal to #root */
Modal.setAppElement("#root");

export default function AboutIntro() {
  const [open, setOpen] = useState(false);

  /* refs */
  const sectionRef = useRef<HTMLElement>(null);
  const headingRefs = useRef<HTMLSpanElement[]>([]);
  const cardRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const counterRefs = useRef<HTMLSpanElement[]>([]);

  /* animations */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current, {
        opacity: 0,
        y: 60,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 85%" },
      });

      gsap.from(headingRefs.current, {
        y: 40,
        opacity: 0,
        stagger: 0.06,
        duration: 0.6,
        ease: "power3.out",
        scrollTrigger: { trigger: headingRefs.current[0], start: "top 80%" },
      });

      gsap.from([cardRef.current, imgRef.current], {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        delay: 0.2,
        scrollTrigger: { trigger: cardRef.current, start: "top 80%" },
      });

      counterRefs.current.forEach((el, i) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 90%",
          once: true,
          onEnter: () => {
            const obj = { v: 0 };
            gsap.to(obj, {
              v: STATS[i].end,
              duration: 2,
              ease: "power3.out",
              onUpdate: () => {
                el.textContent = `${Math.floor(obj.v).toLocaleString()}+`;
              },
            });
          },
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  /* markup */
  return (
    <>
      <section
        ref={sectionRef}
        id="about"
        className="relative mx-auto max-w-7xl px-4 md:px-8 py-24 overflow-hidden"
      >
        {/* dotted globe */}
        <img
          src={DOT_GLOBE}
          alt=""
          aria-hidden
          className="absolute right-0 top-0 w-[700px] lg:w-[850px] pointer-events-none select-none"
        />

        {/* grid */}
        <div className="relative z-10 grid lg:grid-cols-2 gap-10 items-start">
          {/* left column */}
          <div className="space-y-10">
            {/* headline */}
            <h2 className="text-3xl md:text-5xl font-extrabold leading-snug text-gray-900">
              {"Certified Adani Solar "
                .split(" ")
                .map((w, i) => (
                  <span
                    key={i}
                    ref={(el) => { headingRefs.current[i] = el!; }}
                    className="inline-block mr-2"
                  >
                    {w}
                  </span>
                ))}
              <span
                ref={(el) => {
                  headingRefs.current[
                    "Certified Adani Solar Panel Installers".split(" ").length
                  ] = el!;
                }}
                className="inline-block bg-gradient-to-r from-orange-600 via-orange-500 to-yellow-400 bg-clip-text text-transparent"
              >
                Panel Installers
              </span>
            </h2>

            {/* card */}
            <div
              ref={cardRef}
              className="relative bg-white/90 backdrop-blur-sm rounded-md shadow-lg p-8 text-gray-700"
            >
              <span className="absolute left-0 top-6 h-28 w-1 bg-gradient-to-b from-orange-600 via-orange-500 to-yellow-400" />
              <p className="mb-5">
                Looking for a reliable team to install your Adani solar panels? Our certified installers offer expertise and care to make your switch to solar energy easy and stress-free. We help you pick the right Adani panels and handle the installation to high professional standards, ensuring better performance and savings over time. Choose us for dependable service and neat installations. Work with a team that truly cares about you.
              </p>

            </div>

            {/* intro line
            <div className="flex items-center gap-4">
              <h4 className="font-semibold">Watch our story</h4>
              <span className="block w-14 h-px bg-gray-300" />
            </div> */}
          </div>

          {/* right column */}
          <div className="relative">
            <img
              ref={imgRef}
              src={TEAM_IMG}
              alt="Rising Sun Electric team"
              className="w-full rounded-md shadow-lg object-cover"
            />
            <button
              onClick={() => setOpen(true)}
              aria-label="Play intro video"
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2
                         bg-blue-600 text-white flex items-center justify-center
                         w-16 h-16 rounded-full shadow-lg"
            >
              <FiPlay size={24} />
              <span className="absolute inset-0 rounded-full bg-orange-600/30 animate-ping" />
            </button>
          </div>
        </div>

        {/* stats */}
        <div className="mt-20 grid sm:grid-cols-2 lg:grid-cols-4 gap-10 text-center">
          {STATS.map((s, i) => (
            <div key={s.label} className="space-y-1">
              <span
                ref={(el) => { counterRefs.current[i] = el!; }}
                className="block text-4xl md:text-5xl font-bold
                           bg-gradient-to-r from-orange-600 via-orange-500 to-yellow-400
                           bg-clip-text text-transparent"
              >
                0+
              </span>
              <p className="text-sm font-medium text-gray-700">{s.label}</p>
            </div>
          ))}
        </div>

        {/* team cards */}
        <div className="mt-24 grid sm:grid-cols-2 lg:grid-cols-2 gap-10">
          {members.map((m) => (
            <div
              key={m.name}
              className="bg-white/80 backdrop-blur-sm p-6 rounded-lg shadow-lg flex flex-col gap-4"
            >
              <img
                src={m.imageUrl}
                alt={m.name}
                className="h-32 w-32 rounded-full object-cover mx-auto"
              />
              <div className="text-center">
                <h3 className="font-semibold text-lg">{m.name}</h3>
                <p className="text-sm text-orange-600 mb-2">{m.title}</p>
                <p className="text-sm text-gray-600">{m.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* modal video */}
      <Modal
        isOpen={open}
        onRequestClose={() => setOpen(false)}
        className="fixed inset-0 flex items-center justify-center p-4"
        overlayClassName="fixed inset-0 bg-black/60 backdrop-blur-sm"
      >
        <div className="relative w-full max-w-4xl">
          <button
            onClick={() => setOpen(false)}
            className="absolute -right-4 -top-4 bg-white text-black rounded-full p-1 shadow-lg"
            aria-label="Close video"
          >
            <FiX size={20} />
          </button>
          <video
            src={INTRO_VIDEO}
            controls
            autoPlay
            className="w-full h-full rounded-lg"
          />
        </div>
      </Modal>
    </>
  );
}
