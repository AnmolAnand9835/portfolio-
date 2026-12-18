import React, { useState } from "react";
import { ArrowUpRight, Layers } from "lucide-react";
import { CardBody, CardContainer, CardItem } from "../ui/3d-card";
import { PROJECTS, type ProjectCategory, type ProjectItem } from "../../data/portfolio";
import { filterProjectsByCategory } from "../../lib/portfolio-logic";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Backend & Web",
  "AI & Systems",
  "Hardware",
];

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const ProjectImage: React.FC<{ src: string; alt: string; title: string }> = ({
  src,
  alt,
  title,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-lg border border-zinc-800 bg-[#09090b] p-6 text-center">
        <Layers className="h-6 w-6 text-emerald-400" aria-hidden="true" />
        <span className="mt-2 font-display text-sm font-medium text-zinc-300">
          {title}
        </span>
      </div>
    );
  }

  return (
    <div className="aspect-[4/3] w-full overflow-hidden rounded-lg border border-zinc-800/80 bg-[#09090b]">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-300 group-hover/card:scale-[1.02]"
      />
    </div>
  );
};

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const visibleProjects = filterProjectsByCategory(PROJECTS, activeCategory);

  return (
    <section id="projects" className="border-b border-zinc-800/70 bg-[#09090b] py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
              Selected Projects
            </h2>
            <p className="mt-3 text-base text-zinc-400">
              A selection of web applications, local AI tooling, and embedded hardware builds.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-zinc-800 bg-[#101013] p-1 self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const active = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={active}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                    active
                      ? "bg-emerald-500 text-zinc-950 font-semibold"
                      : "text-zinc-400 hover:text-zinc-100"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <CardContainer key={project.id} containerClassName="w-full">
              <CardBody className="group/card relative flex h-full w-full flex-col justify-between rounded-xl border border-zinc-800/80 bg-[#101013] p-6 transition-colors hover:border-zinc-700">
                <div>
                  <CardItem translateZ={20} className="w-full">
                    <ProjectImage
                      src={project.image}
                      alt={project.imageAlt}
                      title={project.title}
                    />
                  </CardItem>

                  <CardItem translateZ={30} className="mt-5 w-full">
                    <p className="font-mono text-xs text-emerald-400">
                      {project.category}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-semibold tracking-tight text-zinc-100">
                      {project.title}
                    </h3>
                  </CardItem>

                  <CardItem translateZ={25} className="mt-2.5 w-full">
                    <p className="text-sm leading-relaxed text-zinc-400">
                      {project.summary}
                    </p>
                  </CardItem>
                </div>

                <CardItem
                  translateZ={20}
                  className="mt-6 flex w-full items-center justify-between gap-4 border-t border-zinc-800/70 pt-4"
                >
                  <span className="truncate font-mono text-xs text-zinc-500">
                    {project.stack.join(" · ")}
                  </span>

                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Inspect ${project.title} architecture`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 transition-colors hover:border-emerald-500/60 hover:text-emerald-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                  >
                    Inspect
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </CardItem>
              </CardBody>
            </CardContainer>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
