/* SolarCalculator.tsx
   — cards now sit in one row (scrollable on small screens) —
*/
import React, { useState, useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { GiSolarPower, GiResize } from 'react-icons/gi';
import { FiZap } from 'react-icons/fi';
import { FaRupeeSign, FaLeaf } from 'react-icons/fa';

/* ────────────────────────────────────────────────────────────────────────── */
/*  Data helpers                                                             */
/* ────────────────────────────────────────────────────────────────────────── */
const CITIES     = ['Mumbai', 'Navi Mumbai', 'Thane', 'Mira-Bhayander'];
const CATEGORIES = ['Residential', 'Commercial', 'Industrial'];

type SpanRef = React.MutableRefObject<HTMLSpanElement | null>;

/* ────────────────────────────────────────────────────────────────────────── */
/*  Component                                                                */
/* ────────────────────────────────────────────────────────────────────────── */
export default function SolarCalculator() {
  const [city,     setCity]     = useState('');
  const [category, setCategory] = useState('');
  const [bill,     setBill]     = useState('');

  const [capacity,  setCapacity]  = useState(0);
  const [savingKwh, setSavingKwh] = useState(0);
  const [savingInr, setSavingInr] = useState(0);
  const [space,     setSpace]     = useState(0);
  const [co2,       setCo2]       = useState(0);

  const capRef = useRef<HTMLSpanElement | null>(null);
  const kwhRef = useRef<HTMLSpanElement | null>(null);
  const inrRef = useRef<HTMLSpanElement | null>(null);
  const spcRef = useRef<HTMLSpanElement | null>(null);
  const co2Ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => animateNumber(capRef, capacity),  [capacity]);
  useEffect(() => animateNumber(kwhRef, savingKwh), [savingKwh]);
  useEffect(() => animateNumber(inrRef, savingInr), [savingInr]);
  useEffect(() => animateNumber(spcRef, space),     [space]);
  useEffect(() => animateNumber(co2Ref, co2),       [co2]);

  /* -- estimation logic --------------------------------------------------- */
  const handleCalculate = () => {
    const monthlyBill = parseFloat(bill);
    if (!city || !category || isNaN(monthlyBill)) return;

    const unitRate        = 8;
    const genPerKwMonthly = 120;
    const sqftPerKw       = 100;
    const kgCo2PerKwh     = 0.8;

    const monthlyUnits   = monthlyBill / unitRate;
    const suggestedKw    = +(monthlyUnits / genPerKwMonthly).toFixed(1);

    const mSavingKwh     = +(suggestedKw * genPerKwMonthly).toFixed(0);
    const mSavingInr     = +(mSavingKwh * unitRate).toFixed(0);
    const reqSpaceSqft   = +(suggestedKw * sqftPerKw).toFixed(0);
    const co2RedKgYr     = +((mSavingKwh * kgCo2PerKwh) * 12).toFixed(0);

    setCapacity(suggestedKw);
    setSavingKwh(mSavingKwh);
    setSavingInr(mSavingInr);
    setSpace(reqSpaceSqft);
    setCo2(co2RedKgYr);
  };

  /* -- UI ----------------------------------------------------------------- */
  return (
    <section className="min-h-auto py-20 md:px-16 bg-gradient-to-b from-yellow-50 via-white to-white font-inter">
      <h1 className="text-4xl font-extrabold text-center text-gray-800 mb-5">
       Find how much you can save
      </h1>
      <p className="text-center text-gray-800 mb-12">
        Our easy-to-use calculator shows you how much you can save and helps you plan with confidence.
      </p>

      {/* Inputs */}
      <div className="flex flex-col md:flex-row gap-4 mb-10 max-w-7xl mx-auto">
        <Select placeholder="Select City"      options={CITIES}     value={city}     onChange={setCity} />
        <Select placeholder="Select Category"  options={CATEGORIES} value={category} onChange={setCategory} />
        <input
          type="number"
          min={0}
          value={bill}
          onChange={(e) => setBill(e.target.value)}
          placeholder="Monthly Electricity Bill (₹)"
          className="flex-1 h-12 rounded-full border border-gray-300 px-5 text-sm placeholder-gray-500
                     focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none"
        />
        <button
          onClick={handleCalculate}
          className="h-12 px-10 rounded-full font-semibold text-white shrink-0
                     bg-gradient-to-b from-yellow-400 to-orange-500 hover:opacity-90"
        >
          Calculate
        </button>
      </div>

      {/* Results –  SINGLE ROW, SCROLLABLE */}
      <div
        className="flex gap-6 lg:gap-8 max-w-7xl justify-center px-2 md:px-0 mx-auto "
      >
        <Card icon={GiSolarPower} title="Suggested Capacity (kW)"    valueRef={capRef} accent="text-orange-500" />
        <Card icon={FiZap}        title="Monthly Saving (kWh)"       valueRef={kwhRef} accent="text-yellow-500" />
        <Card icon={FaRupeeSign}  title="Monthly Saving (₹)"         valueRef={inrRef} accent="text-green-600"  />
        <Card icon={GiResize}     title="Required Space (sq ft)"     valueRef={spcRef} accent="text-blue-600"   />
        <Card icon={FaLeaf}       title="CO₂ Reduction (kg / yr)"    valueRef={co2Ref} accent="text-emerald-600"/>
      </div>
    </section>
  );
}

/* ────────────────────────────────────────────────────────────────────────── */
/*  Helpers                                                                  */
/* ────────────────────────────────────────────────────────────────────────── */
function Select({
  placeholder, options, value, onChange
}: {
  placeholder: string; options: string[]; value: string; onChange: (v: string) => void;
}) {
  return (
    <select
      aria-label={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="flex-1 h-12 rounded-full border border-gray-300 px-5 bg-white text-sm
                 text-gray-700 placeholder-gray-500
                 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none"
    >
      <option value="" disabled hidden>{placeholder}</option>
      {options.map((opt) => (
        <option key={opt} value={opt}>{opt}</option>
      ))}
    </select>
  );
}

function Card({
  title, valueRef, icon: Icon, accent
}: {
  title: string; valueRef: SpanRef;
  icon: React.ComponentType<{ className?: string }>;
  accent?: string;
}) {
  return (
    <div className="min-w-[260px] border border-gray-200 rounded-xl p-6 text-center shadow
                    bg-white flex flex-col justify-between">
      <Icon className={`mx-auto text-4xl mb-3 ${accent ?? 'text-orange-500'}`} />
      <header className="font-semibold mb-2 text-sm text-gray-700 tracking-wide">
        {title}
      </header>
      <span ref={valueRef} className="text-4xl font-extrabold text-gray-800">
        0
      </span>
    </div>
  );
}

function animateNumber(ref: SpanRef, value: number) {
  if (!ref.current) return;
  gsap.to(ref.current, {
    textContent: value,
    duration: 1,
    ease: 'power1.out',
    snap: { textContent: 1 },
  });
}
