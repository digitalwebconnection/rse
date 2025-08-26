/**********************************************************************
  BlogSection.tsx – Rising Sun Electric “Insights” carousel
**********************************************************************/
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";

import h1 from "../../assets/h1.png";
import h2 from "../../assets/h2.jpg";
import h3 from "../../assets/n3.jpg";

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------------------------ */
/*  TYPES & DATA                                                      */
/* ------------------------------------------------------------------ */
interface Post {
  id: number;
  title: string;
  date: string;
  img: string; // resolved by Vite / webpack file-loader
}

const posts: Post[] = [
  {
    id: 1,
    title: "How Rooftop Solar Slashes Home Energy Bills in 2025",
    date: "Apr 12 2025",
    img: h1,
  },
  {
    id: 2,
    title: "Hybrid Inverters: Bridging Grid Power & Battery Storage",
    date: "Mar 28 2025",
    img: h2,
  },
  {
    id: 3,
    title: "Carbon Credits 101: Turning Solar Generation into Revenue",
    date: "Feb 15 2025",
    img: h3,
  },
];

/* ------------------------------------------------------------------ */
/*  COMPONENT                                                         */
/* ------------------------------------------------------------------ */
export default function BlogSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const cardsRef = useRef<HTMLDivElement | null>(null);

  /* GSAP reveal */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".blog-heading", {
        opacity: 0,
        y: 40,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 85%" },
      });

      gsap.from(cardsRef.current?.children ?? [], {
        opacity: 0,
        y: 40,
        stagger: 0.15,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="blog"
      className="mx-auto max-w-7xl space-y-12 px-4 py-24 md:px-8"
    >
      {/* heading */}
      <div className="space-y-2">
        <p className="text-sm font-medium uppercase tracking-widest text-orange-600">
          Insights
        </p>
        <h2 className="blog-heading text-3xl font-extrabold md:text-5xl">
          <span className="bg-gradient-to-r from-orange-600 via-orange-500 to-yellow-400 bg-clip-text text-transparent">
            Innovate&nbsp;&amp;&nbsp;Inspire
          </span>
        </h2>
      </div>

      {/* cards */}
      <div ref={cardsRef} className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {posts.map(({ id, title, date, img }) => (
          <article key={id} className="group flex flex-col">
            <Link
              to="#"
              className="block overflow-hidden rounded-md focus-visible:ring-2 focus-visible:ring-orange-600"
            >
              <img
                src={img}
                alt={title}
                className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
            </Link>

            <div className="mt-6 flex grow flex-col space-y-3">
              <h3 className="text-lg font-medium leading-snug md:text-xl">
                {title}
              </h3>

              <div className="mt-auto flex items-center justify-between text-sm text-gray-600">
                <span>{date}</span>
                <Link
                  to={`/blog`} // replace with `/blog/${id}` when routing is ready
                  className="flex items-center gap-1 font-medium text-orange-700 transition hover:text-orange-600"
                >
                  Read&nbsp;more
                  <FiArrowUpRight />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* CTA */}
      <div className="text-center">
        <Link
          to="#"
          className="group inline-flex items-center gap-2 rounded-full border border-blue-700 px-6 py-3
                     text-blue-700 transition hover:-translate-y-1 hover:bg-blue-700 hover:text-white"
        >
          Browse&nbsp;All&nbsp;Posts
          <FiArrowUpRight className="transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}
