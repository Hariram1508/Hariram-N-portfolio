import { educationCards, profile } from "../data/Portfolio";
import { ArrowDownIcon, EducationIcon } from "./Icons";

export default function About() {
  return (
    <section
      id="about"
      className="relative flex min-h-[70vh] scroll-mt-16 flex-col items-center bg-white px-4 pb-16 pt-10 sm:px-6 md:px-10 lg:px-20 xl:px-24"
    >
      <div className="text-center">
        <p className="text-xs font-semibold text-gray-700 sm:text-sm md:text-base lg:text-lg">
          Get To Know More
        </p>
        <h2 className="mt-1 text-2xl font-bold text-black sm:mt-2 sm:text-3xl md:text-4xl lg:text-5xl">
          About Me
        </h2>
      </div>

      <div className="mt-8 flex w-full max-w-[90rem] flex-col items-center justify-center gap-6 sm:mt-10 sm:gap-8 md:flex-row md:gap-10 lg:gap-12">
        <div className="flex w-full max-w-[95%] flex-col items-center justify-center sm:max-w-[600px] md:max-w-[700px] lg:max-w-[780px]">
          <div className="grid w-full grid-cols-1 justify-center gap-4 sm:grid-cols-2 sm:gap-6 md:gap-8">
            {educationCards.map((card) => (
              <div
                key={card.title}
                aria-label={`${card.title} information`}
                className="flex min-h-[160px] w-full flex-col items-center justify-center rounded-3xl border border-gray-600 bg-white p-4 text-center shadow-sm transition-all duration-300 hover:scale-105 hover:shadow-md"
              >
                <EducationIcon className="h-7 w-7 text-gray-900" />
                <h3 className="mt-2 text-base font-semibold text-black sm:text-lg md:text-xl">
                  {card.title}
                </h3>
                <div className="mt-1 space-y-0.5 text-xs text-gray-700 sm:text-sm">
                  {card.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 w-full text-justify text-xs leading-relaxed text-gray-700 sm:mt-8 sm:text-sm md:mt-10 md:text-base lg:text-lg">
            <p>{profile.aboutText}</p>
            <p className="mt-3 sm:mt-4">
              Curious about my skills? Check out my{" "}
              <a
                href="#experience"
                aria-label="Navigate to Experience section"
                className="font-medium text-gray-900 underline decoration-gray-400 underline-offset-4 hover:text-black focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-offset-2"
              >
                experience
              </a>{" "}
              to see what I bring to the table!
            </p>
          </div>

          <a
            href="#experience"
            aria-label="Explore skills"
            className="mt-6 rounded-full border border-gray-600 px-5 py-2 text-xs font-semibold text-black transition-all duration-300 hover:scale-105 hover:bg-gray-100/80 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-600 focus:ring-offset-2 sm:mt-8 sm:px-6 sm:py-2 sm:text-sm md:text-base"
          >
            Explore My Skills
          </a>
        </div>

        <div className="group relative mx-auto aspect-square w-full max-w-[280px] sm:max-w-[340px] md:max-w-[380px]">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-gray-100/80 to-gray-200/80 shadow-sm transition-transform duration-300 group-hover:scale-105" />
          <img
            src={profile.aboutPhoto || profile.photo}
            alt={`Profile picture of ${profile.name}`}
            className="relative z-10 h-full w-full rounded-2xl object-cover object-top shadow-md transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      </div>

      <a
        href="#experience"
        aria-label="Navigate to Experience section"
        className="absolute bottom-4 right-4 hidden cursor-pointer rounded-full p-2 text-gray-900 transition-transform duration-300 hover:scale-110 sm:right-6 sm:block md:right-10 lg:right-20 xl:right-24"
      >
        <ArrowDownIcon className="h-6 w-6" />
      </a>
    </section>
  );
}
