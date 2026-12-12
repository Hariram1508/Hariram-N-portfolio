import { profile } from "../data/Portfolio";
import {
  FacebookIcon,
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  XIcon,
} from "./Icons";

const socials = [
  { name: "LinkedIn", href: profile.linkedin, Icon: LinkedInIcon },
  { name: "GitHub", href: profile.github, Icon: GitHubIcon },
  { name: "X", href: profile.twitter, Icon: XIcon },
  { name: "Instagram", href: profile.instagram, Icon: InstagramIcon },
  { name: "Facebook", href: profile.facebook, Icon: FacebookIcon },
];

export default function Hero() {
  return (
    <section
      id="profile"
      className="flex min-h-[75vh] flex-col items-center justify-center gap-6 bg-white px-4 py-10 sm:gap-8 sm:px-6 sm:py-12 md:flex-row md:gap-10 md:px-8 md:py-14 lg:gap-12 lg:px-16 xl:gap-14 xl:px-20"
    >
      <div className="relative h-40 w-40 flex-shrink-0 sm:h-48 sm:w-48 md:h-56 md:w-56 lg:h-64 lg:w-64 xl:h-72 xl:w-72">
        <img
          src={profile.photo}
          alt={profile.name}
          className="h-full w-full rounded-full object-cover object-top shadow-lg ring-1 ring-gray-200/70"
        />
      </div>

      <div className="max-w-md text-center md:text-left">
        <p className="text-xs font-semibold tracking-wide text-gray-700 sm:text-sm md:text-base lg:text-lg">
          Hello, I&apos;m
        </p>
        <h1 className="mt-1 text-2xl font-bold leading-tight text-gray-900 sm:mt-2 sm:text-3xl md:mt-3 md:text-4xl lg:text-5xl">
          {profile.name}
        </h1>
        <p className="mt-2 max-w-sm text-sm font-medium text-gray-600 sm:mt-3 sm:text-base md:mt-4 md:text-lg lg:text-xl">
          {profile.tagline}
        </p>

        <div className="mt-5 flex flex-wrap justify-center gap-3 sm:mt-6 sm:gap-4 md:justify-start">
          <a
            href={profile.resume}
            download="Hariram N (Resume).pdf"
            className="rounded-full border border-gray-600 px-4 py-1.5 text-xs font-semibold text-gray-900 transition-all duration-300 hover:scale-105 hover:bg-gray-100/90 hover:text-gray-800 hover:shadow-md sm:px-5 sm:py-2 sm:text-sm md:px-6 md:py-2.5 md:text-base"
          >
            Download CV
          </a>
          <a
            href="#contact"
            className="rounded-full border border-gray-600 bg-gray-600 px-4 py-1.5 text-xs font-semibold text-white transition-all duration-300 hover:scale-105 hover:bg-gray-700 hover:shadow-md sm:px-5 sm:py-2 sm:text-sm md:px-6 md:py-2.5 md:text-base"
          >
            Contact Info
          </a>
        </div>

        <div className="mt-5 flex justify-center gap-4 sm:mt-6 md:justify-start">
          {socials.map((social) => {
            const IconComponent = social.Icon;
            return (
              <a
                key={social.name}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit ${social.name} profile`}
                className="text-gray-900 transition-all duration-300 hover:scale-110 hover:text-gray-600"
              >
                <IconComponent className="h-6 w-6 sm:h-7 sm:w-7" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
