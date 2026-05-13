import { Link } from "react-router-dom";
import { branches } from "../data/branches";

const quickLinks = [
  { label: "About", to: "/#about" },
  { label: "Branches", to: "/#branches" },
  { label: "Academics", to: "/#academics" },
  { label: "Admissions", to: "/#admissions" },
  { label: "Contact", to: "/#contact" },
];

export default function Footer() {
  return (
    <footer id="contact" className="grain-bg bg-[#1a2744] pt-16 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 pb-8 md:flex-row md:items-end md:justify-between">
          <h3 className="font-display text-4xl text-white">Gayatri Public School</h3>
          <p className="max-w-xl font-body text-sm font-light uppercase tracking-[0.2em] text-white/70">
            A trusted CBSE learning community shaping young scholars with character and confidence.
          </p>
        </div>
        <div className="h-px w-full bg-[#c9973a]" />

        <div className="grid gap-10 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h4 className="font-body text-xs font-light uppercase tracking-[0.24em] text-[#c9973a]">
              About
            </h4>
            <p className="mt-4 font-body text-base font-light leading-relaxed text-white/75">
              Gayatri Public School is committed to nurturing curious minds through academic excellence, values-based education, and holistic growth.
            </p>
          </div>

          <div>
            <h4 className="font-body text-xs font-light uppercase tracking-[0.24em] text-[#c9973a]">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-3 font-body text-xs font-light uppercase tracking-[0.2em] text-white/70">
            {quickLinks.map((link) => (
              <li key={link.label}>
                  <Link to={link.to} className="gold-link transition hover:text-[#c9973a]">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          </div>

          <div>
            <h4 className="font-body text-xs font-light uppercase tracking-[0.24em] text-[#c9973a]">
              Branches
            </h4>
            <ul className="mt-4 space-y-3 font-body text-xs font-light uppercase tracking-[0.2em] text-white/70">
            {branches.map((branch) => (
              <li key={branch.id}>
                <Link
                  to={`/branch/${branch.slug}`}
                    className="gold-link transition hover:text-[#c9973a]"
                >
                  {branch.name}
                </Link>
              </li>
            ))}
          </ul>
          </div>

          <div>
            <h4 className="font-body text-xs font-light uppercase tracking-[0.24em] text-[#c9973a]">
              Contact Info
            </h4>
            <p className="mt-4 font-body text-base font-light leading-relaxed text-white/75">
            Head Office: 22 Education Avenue, New Delhi
            <br />
            Phone: +91 98123 45000
            <br />
            Email: info@gayatripublicschool.in
          </p>

            <div className="mt-5 flex items-center gap-3">
              <a href="#" className="text-white/50 transition-colors hover:text-[#c9973a]" aria-label="Facebook">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                <path d="M13.5 21v-8h2.5l.4-3h-2.9V8.2c0-.9.3-1.5 1.6-1.5H16V4.1c-.2 0-.9-.1-1.8-.1-1.8 0-3 1.1-3 3.1V10H9v3h2.4v8h2.1Z" />
              </svg>
            </a>
              <a href="#" className="text-white/50 transition-colors hover:text-[#c9973a]" aria-label="Instagram">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm11 1.5a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
              </svg>
            </a>
              <a href="#" className="text-white/50 transition-colors hover:text-[#c9973a]" aria-label="YouTube">
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
                <path d="M21.6 7.2a2.9 2.9 0 0 0-2-2c-1.8-.5-7.6-.5-7.6-.5s-5.8 0-7.6.5a2.9 2.9 0 0 0-2 2C2 9 2 12 2 12s0 3 .4 4.8a2.9 2.9 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.9 2.9 0 0 0 2-2C22 15 22 12 22 12s0-3-.4-4.8ZM10 15.5v-7l6 3.5-6 3.5Z" />
              </svg>
            </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-8">
          <iframe
            title="Gayatri Public School map"
            src={branches[0].mapEmbedUrl}
            loading="lazy"
            className="h-56 w-full border border-white/20"
          />
          {/* TODO: replace with real data */}
          <div className="mt-6 flex flex-col justify-between gap-4 border-t border-white/10 pt-5 md:flex-row md:items-center">
            <p className="font-body text-xs font-light uppercase tracking-[0.18em] text-white/60">
              Copyright {new Date().getFullYear()} Gayatri Public School. All rights reserved.
            </p>
            <p className="font-body text-xs font-light uppercase tracking-[0.18em] text-white/60">
              Designed with Institutional Warmth
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
