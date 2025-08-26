import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  FiX,
  FiUser,
  FiPhone,
  FiChevronDown,
  FiZap,
  FiHome,
  FiMapPin,
  FiMail,
} from "react-icons/fi";

type Props = { open: boolean; onClose: () => void };

export default function InquiryPopup({ open, onClose }: Props) {
  /* animation refs */
  const overlay = useRef<HTMLDivElement>(null);
  const panel   = useRef<HTMLDivElement>(null);

  /* submit state */
  const [sending, setSending] = useState(false);
  const [sent,    setSent]    = useState(false);

  /* open / close animation */
  useEffect(() => {
    if (!overlay.current || !panel.current) return;

    if (open) {
      gsap.set([overlay.current, panel.current], { clearProps: "all" });
      gsap.fromTo(overlay.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo(
        panel.current,
        { y: 40, scale: 0.9, opacity: 0 },
        { y: 0, scale: 1, opacity: 1, duration: 0.4, delay: 0.1 }
      );
    } else {
      const tl = gsap.timeline({
        onComplete: () => {
          /* block-body returns void ⇒ satisfies type */
          gsap.set([overlay.current, panel.current], { clearProps: "all" });
        },
      });

      tl.to(panel.current, {
        y: 40,
        scale: 0.9,
        opacity: 0,
        duration: 0.3,
      }).to(overlay.current, { opacity: 0, duration: 0.25 }, "-=0.2");
    }
  }, [open]);

  /* Web3Forms submit */
/* submit to Web3Forms */
const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setSending(true);

  // store a reference *now* – it remains valid even after the event is released
  const formEl = e.currentTarget as HTMLFormElement;

  const formData = new FormData(formEl);
  formData.append("access_key", import.meta.env.VITE_WEB3FORMS_KEY as string);
  formData.append("subject",   "New Solar Inquiry");
  formData.append("from_name", (formData.get("name") as string) || "Website");

  try {
    const json = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData,
    }).then(r => r.json());

    if (json.success) {
      /* 🔑 reset the form *immediately* */
      formEl.reset();

      setSent(true);
      setTimeout(() => {
        setSent(false);
        onClose();                 // unmounts the popup
      }, 2500);
    } else {
      alert("Submission failed. Please try again.");
    }
  } catch {
    alert("Network error. Please try again.");
  } finally {
    setSending(false);
  }
};


  /* ——— JSX ——— */
  if (!open) return null;
  return (
    <>
      {/* overlay */}
      <div
        ref={overlay}
        onClick={onClose}
        className="fixed inset-0 z-[99] bg-black/60 backdrop-blur-sm"
      />

      {/* panel */}
      <div
        ref={panel}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4"
        aria-modal
        role="dialog"
      >
        <div className="relative w-full max-w-lg bg-white rounded-2xl p-8 md:p-10 shadow-xl">
          {/* close */}
          <button
            onClick={onClose}
            className="absolute -right-3 -top-3 bg-white text-[#EE5F3C] rounded-full p-1 shadow"
            aria-label="Close inquiry form"
          >
            <FiX size={20} />
          </button>

          {/* heading */}
          <h2 className="text-2xl font-extrabold mb-6 text-center">
            {sent ? "Thank you! 🎉" : "Quick Inquiry"}
          </h2>

          {/* form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <Field icon={FiUser}  placeholder="Full Name"                       name="name"     type="text"   />
            <Field icon={FiPhone} placeholder="Mobile Number"                   name="phone"    type="tel"    />
            <SelectField
              name="segment"
              options={[
                "Residential",
                "Commercial / Industrial",
                "Housing Society",
                "Other",
              ]}
            />
            <Field icon={FiZap}   placeholder="Monthly Electricity Bill (₹)"    name="bill"     type="number" />
            <Field icon={FiHome}  placeholder="City / Location"                 name="city"     type="text"   />
            <Field icon={FiMapPin} placeholder="Pin Code"                       name="pincode"  type="text"   />
            <Field icon={FiMail}  placeholder="Email Address"                   name="email"    type="email"  />

            {/* honeypot (hidden from a11y tree) */}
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
              className="w-full py-3 text-white rounded-md font-semibold transition-colors duration-200 disabled:opacity-60"
              style={{
                background: "linear-gradient(180deg,#FDAE38 0%,#EE7A3C 100%)",
              }}
            >
              {sending ? "Sending…" : sent ? "Sent ✓" : "Get a Free Solar Consultation"}
            </button>
          </form>
        </div>
      </div>
    </>
  );
}

/* ---------- helpers ---------- */
function Field({
  icon: Icon,
  placeholder,
  name,
  type,
}: {
  icon: React.ComponentType<{ className?: string }>;
  placeholder: string;
  name: string;
  type: string;
}) {
  return (
    <div className="relative">
      {/* visually-hidden label ⇒ passes axe a-11-y */}
      <label htmlFor={name} className="sr-only">
        {placeholder}
      </label>

      <input
        id={name}
        type={type}
        name={name}
        placeholder={placeholder}
        required
        className="w-full h-12 rounded-md border border-gray-300 pl-11 pr-4 focus:border-[#EE5F3C] focus:ring-1 focus:ring-[#EE5F3C] outline-none text-sm"
      />
      <Icon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
    </div>
  );
}

function SelectField({
  name,
  options,
}: {
  name: string;
  options: string[];
}) {
  const id = `${name}-select`;
  return (
    <div className="relative">
      {/* visually-hidden label */}
      <label htmlFor={id} className="sr-only">
        Require Solar Solution For
      </label>

      <select
        id={id}
        name={name}
        required
        defaultValue=""
        aria-label="Require Solar Solution For"
        className="w-full h-12 rounded-md border border-gray-300 pl-11 pr-10 focus:border-[#EE5F3C] focus:ring-1 focus:ring-[#EE5F3C] outline-none text-sm appearance-none bg-white"
      >
        <option value="" disabled>
          Require Solar Solution For
        </option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <FiChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
      <FiZap        className="absolute left-3  top-1/2 -translate-y-1/2 text-gray-500" />
    </div>
  );
}
