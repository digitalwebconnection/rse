import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import heroVideo from "../../assets/v1.mp4";

export default function Hero() {
  const heading = useRef<HTMLHeadingElement>(null);
  const paragraph = useRef<HTMLParagraphElement>(null);
  const button = useRef<HTMLAnchorElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  /* GSAP --------------------------------------------------- */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        video.current,
        { scale: 1.15 },
        { scale: 1, duration: 3, ease: "power2.out" }
      );
      gsap.from([heading.current, paragraph.current, button.current], {
        opacity: 0,
        y: 60,
        duration: 1,
        ease: "power3.out",
        stagger: 0.2,
        delay: 0.3,
      });
    });
    return () => ctx.revert();
  }, []);

  /* JSX ---------------------------------------------------- */
  return (
    <section className="relative h-[90vh] flex items-center justify-start overflow-hidden">
      {/* video background */}
      <video
        ref={video}
        src={heroVideo}
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* single black overlay for legibility */}
      <div className="absolute inset-0 bg-black/50" />

      {/* copy */}
      <div className="relative z-10 max-w-4xl px-6 text-white">
        <h1
          ref={heading}
          className="text-4xl md:text-6xl font-extrabold leading-tight mb-4 drop-shadow"
        >
          Mumbai’s Trusted High-Rise Solar Panel Experts
        </h1>

        <p
          ref={paragraph}
          className="max-w-xl md:text-lg leading-relaxed mb-8 text-white/90"
        >
          At <strong className="text-yellow-300">Rising&nbsp;Sun&nbsp;Electric</strong> let your roof go unused when it can help you save money? Our solar solutions turn empty rooftops into energy sources that lower your electricity costs and power your high-rise effectively.
        </p>

        <a
          ref={button}
          href="#services"
          className="inline-block rounded-md font-semibold px-8 py-3
                     bg-gradient-to-r from-orange-600 via-orange-500 to-yellow-400
                     hover:from-blue-700 hover:via-orange-600 hover:to-yellow-500
                     transition-shadow shadow-lg hover:shadow-xl focus:outline-none
                     focus:ring-2 focus:ring-offset-2 focus:ring-yellow-400"
        >
          Explore Our Solutions
        </a>
      </div>
    </section>
  );
}
