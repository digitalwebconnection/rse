import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import solarPanel from "../../assets/h1.png"; // swap with real image

gsap.registerPlugin(ScrollTrigger);

export default function Manufacturing() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const bulletsRef = useRef<HTMLUListElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* section fade-in */
      gsap.from(sectionRef.current, {
        opacity: 0,
        y: 60,
        duration: 0.9,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%" },
      });

      /* image zoom */
      gsap.fromTo(
        imageRef.current,
        { scale: 1.1, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.2,
          ease: "power2.out",
          scrollTrigger: { trigger: imageRef.current, start: "top 75%" },
        }
      );

      /* bullet stagger */
      if (bulletsRef.current) {
        gsap.from(bulletsRef.current.children, {
          opacity: 0,
          y: 20,
          stagger: 0.12,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: { trigger: bulletsRef.current, start: "top 80%" },
        });
      }

      /* counting 1 → 40 */
      ScrollTrigger.create({
        trigger: counterRef.current,
        start: "top 80%",
        once: true,
        onEnter: () => {
          const obj = { val: 1 };
          gsap.to(obj, {
            val: 40,
            duration: 2,
            ease: "power3.out",
            onUpdate() {
              if (counterRef.current) {
                counterRef.current.textContent = Math.round(obj.val).toString();
              }
            },
          });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="max-w-[1280px] mx-auto px-4 md:px-8 py-20 space-y-14"
    >
      {/* headline */}
      <div className="text-center space-y-2">
        <p className="text-sm uppercase tracking-wide text-gray-500">
          Manufacturing
        </p>
        <h2 className="text-2xl md:text-4xl font-semibold">
          Crafting with Care and Precision
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-12 items-center">
        {/* left column – image */}
        <div className="relative">
          <div className="hidden md:block absolute -top-10 -left-10 w-full h-full bg-gray-100" />
          <img
            ref={imageRef}
            src={solarPanel}
            alt="Solar panel manufacturing site"
            className="relative z-10 w-full rounded-sm shadow-lg object-cover"
          />
        </div>

        {/* right column – bullets + big % and ingredients */}
        <div className="grid md:grid-cols-[1fr_auto] gap-8 items-center">
          {/* bullets + ingredients (col-1) */}
          <div className="space-y-8">
            {/* bullets */}
            <ul ref={bulletsRef} className="space-y-4 text-sm text-gray-700">
              {Array.from({ length: 6 }).map((_, idx) => (
                <li key={idx} className="bullet font-medium">
                  <span className="font-semibold">Max. Speed</span>{" "}
                  <span className="text-gray-500">90 km/h (limited)</span>
                </li>
              ))}
            </ul>

            {/* ingredients */}
            <div>
              <h4 className="font-semibold mb-2">Ingredients:</h4>
              <p className="text-sm leading-relaxed text-gray-700">
                Water, Taurine (0.4 %), Caffeine (0.03 %), Sugar, CO₂ (Citric
                Acid), Acidity Regulator (INS 296, Malic Acid), INS 150 c
                (Caramel Color), Niacin (B3), Pantothenic Acid (B5),
                Vitamin B6, Vitamin B2, Vitamin B12. Contains permitted
                synthetic food colors (Green E 140) and added artificial flavor
                (Mint).
              </p>
            </div>
          </div>

          {/* big % (col-2) */}
          <div className="flex flex-col items-end">
            <div className="flex items-start gap-2">
              <span
                ref={counterRef}
                className="text-7xl md:text-8xl font-bold leading-none"
              >
                1
              </span>
              <span className="text-4xl font-bold leading-none self-end mb-2">
                %
              </span>
            </div>
            <p className="mt-1 text-xs uppercase tracking-wide text-gray-500">
              CO₂ footprint reduction.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
