import { useState } from "react";
import { profile } from "../data/Portfolio";

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggleMenu = () => setOpen((prev) => !prev);
  const closeMenu = () => setOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 shadow-sm backdrop-blur">
      <nav className="flex min-h-[10vh] items-center justify-between px-4 sm:px-6 md:px-16 lg:px-40">
        <a
          href="#profile"
          className="text-xl font-semibold text-gray-900 sm:text-2xl md:text-3xl"
        >
          {profile.name}
        </a>

        <ul className="hidden gap-4 text-base sm:gap-6 sm:text-lg md:flex md:gap-8 md:text-xl">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-label={`Navigate to ${link.label} section`}
                className="rounded-md px-3 py-1 text-gray-900 transition-all duration-300 hover:scale-110 hover:bg-gray-100/80 hover:text-gray-800"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="relative md:hidden">
          <button
            type="button"
            className="p-2 focus:outline-none"
            onClick={toggleMenu}
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
          >
            <div className="flex h-4 w-6 cursor-pointer flex-col justify-between sm:h-5 sm:w-7">
              <span
                className={`h-0.5 w-full rounded bg-gray-900 transition-all duration-300 ${
                  open ? "translate-y-1.5 rotate-45 sm:translate-y-2" : ""
                }`}
              />
              <span
                className={`h-0.5 w-full rounded bg-gray-900 transition-all duration-300 ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`h-0.5 w-full rounded bg-gray-900 transition-all duration-300 ${
                  open ? "-translate-y-1.5 -rotate-45 sm:-translate-y-2" : ""
                }`}
              />
            </div>
          </button>

          <div
            className={`absolute right-0 top-full z-50 w-40 overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg transition-all duration-300 ease-in-out sm:w-44 ${
              open ? "max-h-96 opacity-100" : "pointer-events-none max-h-0 opacity-0"
            }`}
          >
            <ul className="flex flex-col items-center py-3 sm:py-4">
              {links.map((link) => (
                <li key={link.href} className="w-full text-center">
                  <a
                    href={link.href}
                    onClick={closeMenu}
                    className="block rounded-md px-3 py-1.5 text-sm font-medium text-gray-900 transition-all duration-300 hover:scale-105 hover:bg-gray-100/90 hover:text-gray-800 sm:px-4 sm:py-2 sm:text-base"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}
