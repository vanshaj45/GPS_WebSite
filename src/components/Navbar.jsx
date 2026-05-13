import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";

const links = [
  { label: "Home", to: "/" },
  { label: "About", to: "/#about" },
  { label: "Branches", to: "/#branches" },
  { label: "Academics", to: "/#academics" },
  { label: "Admissions", to: "/#admissions" },
  { label: "Contact", to: "/#contact" },
];

export default function Navbar() {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname, location.hash]);

  const isActive = (to) => {
    if (to === "/") {
      return location.pathname === "/" && !location.hash;
    }

    const [path, hash] = to.split("#");
    return location.pathname === path && location.hash === `#${hash}`;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#1a2744]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <Link
            to="/"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#c9973a] font-body text-xs font-medium tracking-[0.2em] text-[#c9973a]"
          >
            GPS
          </Link>
          <Link to="/" className="font-display text-xl font-bold tracking-wide text-white">
            Gayatri Public School
          </Link>
          <span className="hidden h-6 w-px bg-[#c9973a]/70 lg:block" />
        </div>

        <nav className="hidden items-center gap-5 lg:flex">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className={`gold-link border-b pb-1 font-body text-xs font-light uppercase tracking-[0.2em] transition-colors duration-300 ${
                isActive(link.to)
                  ? "border-[#c9973a] text-[#c9973a]"
                  : "border-transparent text-white/80 hover:text-[#c9973a]"
              }`}
            >
              {link.label}
            </Link>
          ))}

          <Link
            to="/#admissions"
            className="border border-[#c9973a] px-5 py-1.5 font-body text-xs font-medium uppercase tracking-[0.2em] text-[#c9973a] transition-all duration-300 hover:bg-[#c9973a] hover:text-[#1a2744]"
          >
            Enquire Now
          </Link>
        </nav>

        <button
          type="button"
          className="inline-flex rounded-md border border-white/25 p-2 text-white lg:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          <span aria-hidden="true">☰</span>
        </button>
      </div>

      <div
        className={`overflow-hidden border-t border-white/10 bg-[#1a2744] transition-all duration-300 lg:hidden ${
          isOpen ? "max-h-80" : "max-h-0"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6">
          {links.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className={`gold-link py-2 font-body text-xs font-light uppercase tracking-[0.2em] ${
                isActive(link.to) ? "text-[#c9973a]" : "text-white/80"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <Link
            to="/#admissions"
            className="mt-2 inline-flex w-fit border border-[#c9973a] px-4 py-2 font-body text-xs uppercase tracking-[0.2em] text-[#c9973a]"
          >
            Enquire Now
          </Link>
        </nav>
      </div>
    </header>
  );
}
