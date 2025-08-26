/* --------------------------------------------------------------------
   ProjectSection.tsx – Rising Sun Electric project accordion
-------------------------------------------------------------------- */
import { useState, useRef, useEffect } from "react";
import { FiPlus, FiX, FiArrowUpRight } from "react-icons/fi";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* demo data (swap for API later) */
type Project = {
  id: number;
  capacity: string;
  name: string;
  desc: string;
  location: string;
  images: string[];
};

const projects: Project[] = [
  {
    id: 1,
    capacity: "5 MW",
    name: "Bavla Industrial Rooftop",
    desc: "High-density array powering textile looms 24×7.",
    location: "Bavla • Gujarat",
    images: [
      "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1526498460520-4c246339dccb?auto=format&fit=crop&w=900&q=80",
    ],
  },
  {
    id: 2,
    capacity: "12 MW",
    name: "Kondh Hybrid Plant",
    desc: "Grid-tied PV + 2 MWh lithium storage for peak-shaving.",
    location: "Kondh • Gujarat",
    images: [
      "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=900&q=80",
      "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=900&q=80",
    ],
  },
];

export default function ProjectSection() {
  const [openId, setOpenId] = useState<number | null>(projects[0].id);
  const sectionRef = useRef<HTMLElement>(null);

  /* fade-in section */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current, {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 85%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="max-w-7xl mx-auto px-4 md:px-8 pb-24 space-y-12"
    >
      {/* heading */}
      <div className="space-y-2">
        <p className="text-sm font-medium tracking-widest text-orange-600 uppercase">
          Projects
        </p>
        <h2 className="text-3xl md:text-5xl font-extrabold">
          See Our Solar Success Stories
        </h2>
        <p>Check out the rooftops we've transformed with solar energy. We take pride in delivering reliable energy solutions every time.</p>
      </div>

      {/* accordion */}
      <div className="divide-y">
        {projects.map((p) => (
          <ProjectRow
            key={p.id}
            project={p}
            isOpen={openId === p.id}
            onToggle={() => setOpenId(openId === p.id ? null : p.id)}
          />
        ))}
      </div>

      {/* CTA */}
      <div>
        <a
          href="#"
          className="inline-flex items-center gap-2 px-8 py-3 rounded-full
                     border border-orange-700 hover:bg-orange-700 hover:text-white
                     transition group"
        >
          View All Projects
          <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </section>
  );
}

/* ───────────── row component ───────────── */
function ProjectRow({
  project,
  isOpen,
  onToggle,
}: {
  project: Project;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const contentRef = useRef<HTMLDivElement>(null);

  /* animate open / close */
  useEffect(() => {
    if (!contentRef.current) return;
    gsap.to(contentRef.current, {
      height: isOpen ? "auto" : 0,
      opacity: isOpen ? 1 : 0,
      duration: 0.5,
      ease: "power2.inOut",
    });
  }, [isOpen]);

  return (
    <div className="py-8 space-y-6">
      {/* summary bar */}
      <div className="grid grid-cols-[auto_1fr_auto] items-start gap-4">
        <div className="flex items-center gap-2 text-lg font-medium">
          <span className="h-2 w-2 bg-yellow-400 rounded-full" />
          {project.capacity}
        </div>

        <div className="space-y-1">
          <h3 className="font-semibold text-lg">{project.name}</h3>
          <p className="text-sm text-gray-700">{project.desc}</p>
        </div>

        <button
          onClick={onToggle}
          aria-label="toggle project"
          className="p-2 rounded-full border border-gray-300 hover:bg-gray-100 transition"
        >
          {isOpen ? <FiX size={18} /> : <FiPlus size={18} />}
        </button>
      </div>

      {/* expandable panel */}
      <div
        ref={contentRef}
        className="overflow-hidden"
        style={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
      >
        <div className="grid sm:grid-cols-2 gap-4 mb-6">
          {project.images.map((url) => (
            <img
              key={url}
              src={url}
              alt={project.name}
              className="w-full h-64 object-cover rounded-md"
            />
          ))}
        </div>

        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-grow">
            <div className="rounded-md border px-4 py-3 text-sm text-gray-800">
              {project.location}
            </div>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 border px-6 py-3 rounded-full
                       bg-gradient-to-r from-orange-600 via-orange-500 to-yellow-400
                       text-white hover:brightness-110 transition group"
          >
            View Details
            <FiArrowUpRight className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
