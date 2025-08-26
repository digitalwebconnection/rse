// src/components/Footer.jsx
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaInstagram,
} from "react-icons/fa";          // npm i react-icons

export default function Footer() {
  /* Every social item now has a unique id */
  const socials = [
    { id: "fb", Icon: FaFacebookF, href: "#" },
    { id: "tw", Icon: FaTwitter, href: "#" },
    { id: "ln", Icon: FaLinkedinIn, href: "#" },
    { id: "in", Icon: FaInstagram, href: "#" },
  ];


  return (
    <footer className="bg-blue-950 text-gray-300">
      {/* ─── Top section ─────────────────────────────────────────── */}
      <div className="mx-auto max-w-7xl px-6 py-12 sm:px-8 lg:px-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2 ">
              <img src={logo} alt="Logo" className="h-19 w-auto bg-white px-8 rounded-xl" />
            </Link>
            <p className="mt-4 text-sm leading-relaxed">
              Powering homes &amp; businesses with clean, affordable solar
              solutions across the globe.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {[
                { label: "About Us", path: "/about_us" },
                { label: "On-Grid", path: "/on-grid" },
                { label: "Off-Grid", path: "/off-grid" },
                { label: "FAQ`s", path: "/faqs" },
                { label: "Privacy Policy", path: "/privacypolicy" },
              ].map(({ label, path }) => (
                <li key={label}>
                  <Link to={path} className="transition hover:text-indigo-400">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
              Services
            </h3>
            <ul className="space-y-2">
              {[
                { label: "Industrial", path: "/industrial_Solar_Solutions" },
                { label: "Commercial", path: "/commercial_Solar_Solutions" },
                { label: "Residential", path: "/Residential_Solar_Solutions" },
              ].map(({ label, path }) => (
                <li key={label}>
                  <Link to={path} className="transition hover:text-indigo-400">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials */}
          <div>
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-white">
              Contact
            </h3>
            <Link to={"/contact"} className="text-sm">
              Shop 4, Somaiya Chambers, <br /> Opp. Metro Shoes,
              SV Road, <br /> Malad W, Mumbai 400064
            </Link>
            <p className="mt-2 text-sm">
              <a
                href="tel:+91-98765-43210"
                className="transition hover:text-indigo-400"
              >
                +91 70212 13467
              </a>
            </p>
            <p className="mt-2 text-sm">
              <a
                href="mailto:info@solaredge.com"
                className="transition hover:text-indigo-400"
              >
                risingsunelect@gmail.com
              </a>
            </p>

            {/* Social icons */}
            <div className="mt-4 flex gap-4">
              {socials.map(({ id, Icon, href }) => (
                <a
                  key={id}                       /* ✅ unique key */
                  href={href}
                  aria-label={id}
                  className="rounded-full bg-gray-800 p-2 transition hover:bg-indigo-500"
                >
                  <Icon className="h-4 w-4 text-white" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ─── Bottom bar ─────────────────────────────────────────── */}
      <div className="border-t border-gray-700 py-4">
        <p className="text-center text-xs text-gray-400">
          © {new Date().getFullYear()} SolarEdge. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
