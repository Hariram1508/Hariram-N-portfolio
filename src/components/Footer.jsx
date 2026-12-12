import { profile } from "../data/Portfolio";

const CURRENT_YEAR = new Date().getFullYear();

const links = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="flex min-h-[18vh] flex-col items-center justify-center border-t border-gray-200 bg-white px-4 py-8 sm:px-6 md:px-8 lg:px-16 xl:px-24">
      <nav aria-label="Footer navigation">
        <ul className="flex flex-wrap justify-center gap-3 text-sm sm:gap-4 sm:text-base md:gap-6 md:text-lg lg:gap-8 lg:text-xl">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                aria-label={`Navigate to ${link.label} section`}
                className="inline-block rounded-md px-2 py-1 text-gray-900 transition-all duration-300 hover:scale-105 hover:bg-gray-100/90 hover:text-gray-800 sm:px-3 sm:py-1.5"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="mt-5 text-center text-xs tracking-wide text-gray-600 sm:mt-6 sm:text-sm md:text-base">
        Copyright © {CURRENT_YEAR} {profile.name}. All Rights Reserved.
      </p>
    </footer>
  );
}
