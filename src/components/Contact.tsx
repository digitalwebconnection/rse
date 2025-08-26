/* --------------------------------------------------------------
   Contact.tsx — with Web3Forms submit + IntersectionObserver map
----------------------------------------------------------------*/

import { useRef, useEffect, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { IconType } from "react-icons";
import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiLinkedin,
  FiFacebook,
  FiInstagram,
  FiSend,
} from "react-icons/fi";

gsap.registerPlugin(ScrollTrigger);

/* ------------------------------------------------------------------ */
/*  MAIN COMPONENT                                                    */
/* ------------------------------------------------------------------ */
export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const formRef    = useRef<HTMLFormElement>(null);
  const detailsRef = useRef<HTMLDivElement>(null);

  /* animation on scroll */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current, {
        opacity: 0,
        y: 50,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: { trigger: sectionRef.current, start: "top 90%" },
      });

      gsap.from([formRef.current, detailsRef.current], {
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
        delay: 0.2,
        scrollTrigger: { trigger: sectionRef.current, start: "top 85%" },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  /* submit state */
  const [sending, setSending] = useState(false);
  const [sent,    setSent]    = useState(false);

  /* Web3Forms submit */
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);

    /* keep the element before React recycles the synthetic event */
    const formEl = e.currentTarget as HTMLFormElement;

    const formData = new FormData(formEl);
    formData.append("access_key", import.meta.env.VITE_WEB3FORMS_KEY as string);
    formData.append("subject",   "New contact message");
    formData.append("from_name", (formData.get("name") as string) || "Website");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      }).then(r => r.json());

      if (res.success) {
        formEl.reset();
        setSent(true);
        setTimeout(() => setSent(false), 4000);
      } else {
        alert("Submission failed. Please try again.");
      }
    } catch {
      alert("Network error. Please try again.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24"
    >
      {/* backdrop */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#FFF7E0] to-white" />

      {/* headline */}
      <div className="text-center mb-12 sm:mb-16 space-y-2 sm:space-y-3">
        <p className="text-xs sm:text-sm uppercase tracking-widest text-[#EE5F3C] font-semibold">
          Contact us
        </p>
        <h1 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold">
          Let’s start a conversation
        </h1>
        {sent ? (
          <p className="max-w-md sm:max-w-xl mx-auto text-green-600 text-sm sm:text-base font-semibold">
            Thanks for reaching out — we’ll get back to you shortly! 🎉
          </p>
        ) : (
          <p className="max-w-md sm:max-w-xl mx-auto text-gray-600 text-sm sm:text-base">
            Have a question about solar solutions, pricing or partnerships? Our
            team is ready to help.
          </p>
        )}
      </div>

      {/* contact grid */}
      <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
        {/* form */}
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="space-y-5 sm:space-y-6 bg-white/70 backdrop-blur rounded-xl shadow-lg p-6 sm:p-10"
        >
          <div className="grid gap-4 sm:gap-6 md:grid-cols-2">
            <Input label="Name"   name="name"   type="text"  />
            <Input label="Email"  name="email"  type="email" />
          </div>
          <Input    label="Subject" name="subject" type="text" />
          <Textarea label="Message" name="message" rows={5} />

          {/* honeypot */}
          <input
            type="checkbox"
            name="botcheck"
            className="hidden"
            aria-hidden="true"
            tabIndex={-1}
          />

          <button
            type="submit"
            disabled={sending || sent}
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto text-white px-6 py-3 rounded-full font-semibold transition disabled:opacity-60"
            style={{
              background: "linear-gradient(180deg,#FDC115 0%,#EE5F3C 100%)",
            }}
          >
            {sending ? "Sending…" : sent ? "Sent ✓" : "Send message"}
            {!sent && <FiSend size={18} />}
          </button>
        </form>

        {/* details + socials */}
        <div
          ref={detailsRef}
          className="space-y-8 sm:space-y-10 lg:pl-4 text-gray-700 max-w-md"
        >
          <div className="space-y-6">
            <ContactLine icon={FiPhone}   heading="Phone"   text="+91 70212 13467" />
            <ContactLine icon={FiMail}    heading="Email"   text="risingsunelect@gmail.com" />
            <ContactLine icon={FiMapPin}  heading="Address" text="Shop 4, Somaiya Chambers, SV Road, Malad W, Mumbai 400064" />
          </div>

          <hr className="border-gray-200" />

          <div className="space-y-3">
            <h3 className="font-semibold">Follow us</h3>
            <div className="flex gap-6 text-lg sm:text-xl text-[#EE5F3C]">
              <Social icon={FiLinkedin}  href="#" label="LinkedIn"  />
              <Social icon={FiFacebook}  href="#" label="Facebook"  />
              <Social icon={FiInstagram} href="#" label="Instagram" />
            </div>
          </div>
        </div>
      </div>

      {/* map (lazy-loaded with fallback) */}
      <LazyMap className="mt-20 sm:mt-24" />
    </section>
  );
}

/* ------------------------------------------------------------------ */
/*  LAZY MAP WITH INTERSECTION OBSERVER FALLBACK                      */
/* ------------------------------------------------------------------ */
function LazyMap({ className }: { className?: string }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isInView, setInView] = useState(false);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    if (wrapperRef.current) io.observe(wrapperRef.current);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={wrapperRef}
      className={`${className ?? ""} w-full h-64 sm:h-80 lg:h-96 rounded-xl overflow-hidden shadow-lg`}
    >
      {isInView && (
        <iframe
          title="Rising Sun Electric Location"
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d60291.34353845295!2d72.847014!3d19.186073!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b74f52110461%3A0x97dc3ebc876a4078!2sRising%20Sun%20Electric%20%7C%20Solar%20Panel%20Installation%20in%20Mumbai%20%7C%20Solar%20EPC%20%7C%20Renewable%20Energy!5e0!3m2!1sen!2sin!4v1750914359623!5m2!1sen!2sin"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  HELPER SUB-COMPONENTS                                             */
/* ------------------------------------------------------------------ */
function Input({
  label,
  name,
  type,
}: {
  label: string;
  name: string;
  type: string;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        className="h-11 rounded-md border border-gray-300 px-3 focus:border-[#EE5F3C] focus:ring-1 focus:ring-[#EE5F3C] transition outline-none text-sm"
      />
    </div>
  );
}

function Textarea({
  label,
  name,
  rows = 4,
}: {
  label: string;
  name: string;
  rows?: number;
}) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={name} className="text-sm font-medium">
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        required
        rows={rows}
        className="rounded-md border border-gray-300 px-3 py-2 focus:border-[#EE5F3C] focus:ring-1 focus:ring-[#EE5F3C] transition outline-none resize-none text-sm"
      />
    </div>
  );
}

function ContactLine({
  icon: Icon,
  heading,
  text,
}: {
  icon: IconType;
  heading: string;
  text: string;
}) {
  return (
    <div className="flex items-start gap-3">
      <div
        className="flex-none h-10 w-10 flex items-center justify-center rounded-full text-white"
        style={{
          background: "linear-gradient(180deg,#FDC115 0%,#EE5F3C 100%)",
        }}
      >
        <Icon className="w-4 h-4" />
      </div>
      <div className="text-sm leading-[1.35rem]">
        <h4 className="font-semibold">{heading}</h4>
        <p>{text}</p>
      </div>
    </div>
  );
}

function Social({
  icon: Icon,
  href,
  label,
}: {
  icon: IconType;
  href: string;
  label: string;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      className="hover:text-[#FDC115] transition"
    >
      <Icon />
    </a>
  );
}
