import { internships, skillGroups } from "../data/Portfolio";
import { ArrowDownIcon, CheckmarkIcon, ExperienceBadgeIcon } from "./Icons";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative min-h-[70vh] scroll-mt-16 bg-white px-4 pb-16 pt-10 sm:px-6 md:px-8 lg:px-16 xl:px-24"
    >
      <div className="mb-8 text-center sm:mb-10 md:mb-12">
        <p className="text-sm font-semibold tracking-wide text-gray-700 sm:text-base md:text-lg lg:text-xl">
          Explore My
        </p>
        <h2 className="mt-1 text-3xl font-bold leading-tight text-gray-900 sm:mt-2 sm:text-4xl md:text-5xl">
          Experience
        </h2>
      </div>

      <div className="mx-auto flex max-w-6xl flex-col items-center gap-10">
        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              aria-label={`${group.title} skills`}
              className="w-full rounded-2xl border border-gray-200 bg-white p-5 shadow-md ring-1 ring-gray-100/50 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:ring-gray-300/50 sm:rounded-3xl sm:p-6"
            >
              <h3 className="mb-4 text-center text-lg font-semibold tracking-tight text-gray-900 sm:mb-5 sm:text-xl md:text-2xl">
                {group.title}
              </h3>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-x-4 sm:gap-y-3">
                {group.skills.map((skill) => (
                  <div key={skill.name} className="flex items-start gap-2.5">
                    <CheckmarkIcon className="mt-0.5 h-5 w-5 flex-shrink-0 text-gray-900" />
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-gray-900 sm:text-sm">
                        {skill.name}
                      </span>
                      <span className="text-xs text-gray-500">{skill.level}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="w-full">
          <h3 className="mb-5 text-center text-xl font-semibold text-gray-900 sm:text-2xl">
            Internships
          </h3>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 md:gap-8">
            {internships.map((item) => (
              <article
                key={`${item.company}-${item.role}`}
                className="rounded-2xl border border-gray-200 bg-white p-6 shadow-md ring-1 ring-gray-100/50 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl sm:rounded-3xl"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex items-start gap-3">
                    <ExperienceBadgeIcon className="mt-1 h-5 w-5 flex-shrink-0 text-gray-900" />
                    <div>
                      <h4 className="text-base font-semibold text-gray-900 sm:text-lg">
                        {item.role}
                      </h4>
                      <p className="text-sm font-medium text-gray-600">{item.company}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                    {item.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-1.5 text-xs text-gray-600 sm:text-sm">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="mt-1.5 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-gray-500" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </div>

      <a
        href="#projects"
        aria-label="Navigate to Projects section"
        className="absolute bottom-4 right-4 hidden cursor-pointer rounded-full p-2 text-gray-900 transition-transform duration-300 hover:scale-110 sm:right-8 sm:block md:right-10"
      >
        <ArrowDownIcon className="h-6 w-6" />
      </a>
    </section>
  );
}
