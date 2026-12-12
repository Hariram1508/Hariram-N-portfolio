import { useState } from "react";
import { profile, projects } from "../data/Portfolio";
import { ArrowDownIcon } from "./Icons";

const filters = ["All", "Live Demos", "Full Stack", "Frontend"];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");

  const visibleProjects = projects.filter((project) => {
    if (activeFilter === "All") return true;
    if (activeFilter === "Live Demos") return Boolean(project.live);
    return project.category === activeFilter;
  });

  return (
    <section
      id="projects"
      className="relative scroll-mt-16 bg-white px-4 pb-16 pt-10 sm:px-8 md:px-10 lg:px-16"
    >
      <div className="text-center">
        <p className="text-sm font-semibold text-gray-700 sm:text-base">Browse My Recent</p>
        <h2 className="mt-1 pb-6 text-2xl font-bold text-black sm:text-3xl md:text-4xl lg:text-5xl">
          Projects
        </h2>
      </div>

      <div
        className="mb-10 flex flex-wrap justify-center gap-3"
        role="tablist"
        aria-label="Filter projects"
      >
        {filters.map((filter) => {
          const isActive = activeFilter === filter;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-all duration-300 sm:text-sm ${
                isActive
                  ? "border-gray-900 bg-gray-900 text-white shadow-sm"
                  : "border-gray-400 bg-white text-gray-700 hover:border-gray-700 hover:bg-gray-100"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <article
            key={project.title}
            className="group flex w-full flex-col rounded-3xl border border-gray-600 bg-white/90 p-5 shadow-sm ring-1 ring-gray-100/50 transition-all duration-300 hover:scale-[1.03] hover:shadow-lg hover:ring-gray-300/50 sm:p-6"
          >
            <div className="relative aspect-video w-full overflow-hidden rounded-2xl border border-gray-200 bg-gray-100">
              <img
                src={project.image}
                alt={`${project.title} preview`}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
              />
              <span className="absolute right-2.5 top-2.5 rounded-full border border-gray-200 bg-white/95 px-2.5 py-0.5 text-[11px] font-semibold text-gray-800 shadow-sm backdrop-blur">
                {project.tag}
              </span>
            </div>

            <h3 className="mt-5 text-center text-lg font-semibold text-black sm:text-xl">
              {project.title}
            </h3>

            <p className="mt-2 flex-1 text-center text-xs leading-relaxed text-gray-600 sm:text-sm">
              {project.description}
            </p>

            <div className="mt-4 flex flex-wrap justify-center gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-gray-200 px-3 py-1 text-xs font-medium text-gray-800"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {project.code && (
                <a
                  href={project.code}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${project.title} on GitHub`}
                  className="rounded-full border border-gray-600 px-5 py-2 text-xs font-semibold text-black transition-all duration-300 hover:bg-gray-100/80 hover:text-gray-800 sm:text-sm"
                >
                  Github
                </a>
              )}
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View live demo of ${project.title}`}
                  className="rounded-full border border-gray-600 bg-gray-900 px-5 py-2 text-xs font-semibold text-white transition-all duration-300 hover:bg-gray-700 sm:text-sm"
                >
                  Live Demo
                </a>
              )}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-10 flex justify-center">
        <a
          href={`${profile.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full border border-gray-600 px-6 py-2.5 text-xs font-semibold text-gray-900 transition-all duration-300 hover:scale-105 hover:bg-gray-100 sm:text-sm"
        >
          View All Repositories on GitHub →
        </a>
      </div>

      <a
        href="#contact"
        aria-label="Navigate to Contact section"
        className="absolute bottom-4 right-4 hidden cursor-pointer rounded-full p-2 text-gray-900 transition-transform duration-300 hover:scale-110 sm:right-8 sm:block md:right-10"
      >
        <ArrowDownIcon className="h-6 w-6" />
      </a>
    </section>
  );
}
