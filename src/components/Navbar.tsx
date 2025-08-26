// src/components/Navbar.tsx
import  { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import {
  FiChevronDown,
  FiChevronUp,
  FiMenu,
  FiX,
} from "react-icons/fi";
import clsx from "clsx";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import logo from "../assets/logo.png";

gsap.registerPlugin(ScrollTrigger);

/* nav data ---------------------------------------------------- */
const NAV = [
  {
    label: "About Us",
    children: [
      { label: "About Us", to: "/about_us" },
      { label: "Why Rising Sun", to: "/why-rising-sun" },
      { label: "Customer Reviews", to: "/customer-reviews" },
      { label: "Careers", to: "/careers" },
      { label: "RSC Certified", to: "/certified_installer_page" },
    ],
  },
  {
    label: "Solar Solutions",
    children: [
      { label: "On-Grid", to: "/on-grid" },
      { label: "Off-Grid", to: "/off-grid" },
      { label: "Our Promise", to: "/our-promise" },
    ],
  },
  {
    label: "Services",
    children: [
      { label: "Industrial", to: "/industrial_Solar_Solutions" },
      { label: "Commercial", to: "/commercial_Solar_Solutions" },
      { label: "Residential", to: "/Residential_Solar_Solutions" },
    ],
  },
  {
    label: "Support",
    children: [
      { label: "FAQ`s", to: "/faqs" },
      { label: "Solar Insights", to: "/solar-insights" },
    ],
  },


  { label: "Blog", to: "/blog" },
  { label: "Contact Us", to: "/contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSub, setOpenSub] = useState<string | null>(null);
  const nav = useRef<HTMLElement>(null);
  const list = useRef<HTMLUListElement>(null);

  /* animations ------------------------------------------------- */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        nav.current,
        { y: -40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: "power3.out" }
      );

      gsap.from(list.current?.children || [], {
        opacity: 0,
        y: -8,
        stagger: 0.06,
        delay: 0.3,
        duration: 0.4,
      });

      ScrollTrigger.create({
        trigger: document.body,
        start: "top -40",
        onEnter: () =>
          gsap.to(nav.current, { height: "64px", boxShadow: "0 1px 6px rgba(0,0,0,.08)", duration: 0.25 }),
        onLeaveBack: () =>
          gsap.to(nav.current, { height: "96px", boxShadow: "0 0 0 rgba(0,0,0,0)", duration: 0.25 }),
      });
    });
    return () => ctx.revert();
  }, []);

  /* helpers ---------------------------------------------------- */
  const toggleMobile = () => {
    setMobileOpen(!mobileOpen);
    if (mobileOpen) setOpenSub(null);
  };
  const toggleSub = (l: string) => setOpenSub(openSub === l ? null : l);

  /* JSX -------------------------------------------------------- */
  return (
    <header
      ref={nav}
      className="sticky top-0 z-50 h-24 w-full bg-white/80 backdrop-blur
                 transition-all"
    >
      <div className="mx-auto max-w-7xl h-full flex items-center justify-between px-4 lg:px-8">
        {/* logo */}
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Logo" className="h-19 w-auto" />
        </Link>

        {/* desktop nav */}
        <ul
          ref={list}
          className="hidden lg:flex gap-10 text-[15px] font-medium text-gray-800"
        >
          {NAV.map(({ label, to, children }) => (
            <li key={label} className="relative group">
              {children ? (
                <>
                  <button className="flex items-center gap-1 hover:text-[#EE5F3C]">
                    {label}
                    <FiChevronDown size={14} />
                  </button>
                  {/* dropdown */}
                  <ul
                    className="invisible opacity-0 translate-y-2 group-hover:opacity-100
                               group-hover:visible transition-all duration-200
                               absolute left-0 mt-3 w-44 rounded-lg bg-white shadow-lg ring-1
                               ring-black/5 space-y-1 py-2"
                  >
                    {children.map((c) => (
                      <li key={c.label}>
                        <Link
                          to={c.to}
                          className="block px-4 py-2 text-sm hover:bg-gray-50"
                        >
                          {c.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <Link to={to!} className="hover:text-[#EE5F3C]">
                  {label}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* burger */}
        <button
          onClick={toggleMobile}
          className="lg:hidden p-2 text-gray-800"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <FiX size={26} /> : <FiMenu size={26} />}
        </button>
      </div>

      {/* mobile panel */}
      <div
        className={clsx(
          "lg:hidden origin-top transition-transform",
          mobileOpen ? "scale-y-100" : "scale-y-0"
        )}
      >
        <ul className="bg-white border-t divide-y">
          {NAV.map(({ label, to, children }) => (
            <li key={label}>
              {!children ? (
                <Link
                  to={to!}
                  onClick={() => setMobileOpen(false)}
                  className="block px-6 py-4 text-gray-800"
                >
                  {label}
                </Link>
              ) : (
                <>
                  <button
                    onClick={() => toggleSub(label)}
                    className="w-full flex justify-between items-center
                               px-6 py-4 text-gray-800"
                  >
                    {label}
                    {openSub === label ? <FiChevronUp /> : <FiChevronDown />}
                  </button>
                  {openSub === label && (
                    <ul className="bg-gray-50">
                      {children.map((c) => (
                        <li key={c.label} className="border-t">
                          <Link
                            to={c.to}
                            onClick={() => setMobileOpen(false)}
                            className="block px-10 py-3 text-gray-700 hover:text-[#EE5F3C]"
                          >
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
