"use client";

import { useState } from "react";
import Image from "next/image";
import { Github, ExternalLink, PlayCircle } from "lucide-react";
import {
  projects,
  projectFilters,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";
import { Icon } from "@/components/icon-map";

type FilterKey = (typeof projectFilters)[number]["key"];
type RealCategory = Exclude<ProjectCategory, "all">;

const categoryMeta: Record<
  RealCategory,
  { label: string; icon: string; dot: string }
> = {
  web: { label: "Web Development", icon: "Globe", dot: "bg-thulian" },
  cpp: { label: "C++ Projects", icon: "Code2", dot: "bg-teal" },
  ai: { label: "AI & Automation", icon: "Bot", dot: "bg-brook" },
};

// Where clicking the whole card should take you, based on category.
function getPrimaryUrl(project: Project): string {
  if (project.category === "web") return project.liveUrl ?? project.codeUrl;
  if (project.category === "ai") return project.videoUrl || project.codeUrl;
  return project.codeUrl; // cpp
}

function getActionLabel(project: Project): { label: string; Icon: typeof Github } {
  if (project.category === "web") return { label: "Visit live site", Icon: ExternalLink };
  if (project.category === "ai") {
    return project.videoUrl
      ? { label: "Watch demo", Icon: PlayCircle }
      : { label: "View source (demo coming soon)", Icon: Github };
  }
  return { label: "View source code", Icon: Github };
}

function ProjectCard({ project }: { project: Project }) {
  const url = getPrimaryUrl(project);
  const { label, Icon: ActionIcon } = getActionLabel(project);

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex flex-col overflow-hidden rounded-3xl border border-border bg-card transition-transform hover:-translate-y-1"
    >
      <div className="relative aspect-video w-full overflow-hidden bg-background-elevated">
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h4 className="font-display text-lg font-semibold text-foreground">
          {project.title}
        </h4>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-foreground-muted">
          {project.description}
        </p>

        <div className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-teal/10 px-3 py-1 font-mono text-xs text-teal"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-1.5 border-t border-border pt-4 text-sm font-medium text-accent">
          <ActionIcon className="h-4 w-4" />
          {label}
        </div>
      </div>
    </a>
  );
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const categories: RealCategory[] =
    activeFilter === "all"
      ? ["web", "cpp", "ai"]
      : [activeFilter as RealCategory];

  return (
    <section id="projects" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-2 font-mono text-sm text-teal">03 · projects</p>
        <h2 className="font-display text-4xl font-semibold text-foreground">
          Things I&apos;ve built
        </h2>
        <p className="mt-3 max-w-lg text-foreground-muted">
          Grouped like branches on a tree — pick a filter to prune it down to
          one.
        </p>

        {/* Filter buttons */}
        <div className="mt-8 flex flex-wrap gap-3">
          {projectFilters.map((filter) => (
            <button
              key={filter.key}
              type="button"
              onClick={() => setActiveFilter(filter.key)}
              className={`flex items-center gap-2 rounded-full border px-5 py-2 font-mono text-sm transition-colors ${
                activeFilter === filter.key
                  ? "border-thulian bg-thulian text-white"
                  : "border-border text-foreground-muted hover:border-accent hover:text-accent"
              }`}
            >
              <Icon name={filter.icon} className="h-4 w-4" />
              {filter.label}
            </button>
          ))}
        </div>

        {/* Tree: vine + branches */}
        <div className="mt-14">
          {categories.map((catKey, index) => {
            const meta = categoryMeta[catKey];
            const catProjects = projects.filter((p) => p.category === catKey);
            const isLast = index === categories.length - 1;

            if (catProjects.length === 0) return null;

            return (
              <div key={catKey} className="flex gap-5 md:gap-8">
                {/* vine column: node + connecting line down to the next branch */}
                <div className="flex flex-col items-center">
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full ${meta.dot} ring-4 ring-background`}
                  >
                    <Icon name={meta.icon} className="h-4 w-4 text-white" />
                  </span>
                  {!isLast && (
                    <span className="w-0.5 flex-1 bg-gradient-to-b from-dusty-rose to-border" />
                  )}
                </div>

                {/* branch content */}
                <div className={`flex-1 ${isLast ? "pb-2" : "pb-16"}`}>
                  <h3 className="mb-6 pt-1 font-display text-2xl font-semibold text-foreground">
                    {meta.label}
                  </h3>
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {catProjects.map((project) => (
                      <ProjectCard key={project.title} project={project} />
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
