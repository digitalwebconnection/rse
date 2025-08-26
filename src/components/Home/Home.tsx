// src/pages/Home.tsx
import { useState, useEffect } from 'react';

import Hero from '../Home/Hero';
import PromoBelt from '../Home/PromoBelt';
import ServicesVerticalScroll from '../Home/ServicesVerticalScroll';
import AboutIntro from '../Home/AboutIntro';
import ProjectSection from '../Home/ProjectSection';
import BlogSection from '../Home/BlogSection';
import SolarCalculator from '../Home/SolarCalculator'; // ⬅️  NEW

import InquiryPopup from '../InquiryPopup';

export default function Home() {
  const [popupOpen, setPopupOpen] = useState(false);

  /* ─── open popup automatically on first render ─── */
  useEffect(() => {
    const timer = setTimeout(() => setPopupOpen(true), 0); // 0ms = immediately
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* sections */}
      <Hero />
      <PromoBelt />
      <ServicesVerticalScroll />
      <AboutIntro />

      {/* 🌞  New Solar Calculator section */}
      <SolarCalculator />
      <ProjectSection />
      <BlogSection />

      {/* fallback manual button in case user closes & reopens */}
      <button
        onClick={() => setPopupOpen(true)}
        className="fixed bottom-6 right-6 z-[98] rounded-full p-4 shadow-lg text-white"
        style={{ background: 'linear-gradient(180deg,#FDC115 0%,#EE5F3C 100%)' }}
      >
        Inquiry
      </button>

      {/* popup */}
      <InquiryPopup open={popupOpen} onClose={() => setPopupOpen(false)} />
    </>
  );
}
