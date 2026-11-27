import React from "react";
import {
  FolderGit2,
  ExternalLink,
  Github,
  ShieldAlert,
  Cpu,
  CheckCircle2,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import {
  FEATURED_PROJECTS,
  ADDITIONAL_PROJECT,
  ProjectItem,
} from "@/data/portfolio";

function ProjectCard({ project }: { project: ProjectItem }) {
  const isPrimaryFeatured = project.featured;

  return (
    <article
      className={`flex flex-col justify-between rounded-xl border p-6 transition-colors ${
        isPrimaryFeatured
          ? "border-sky-500/40 bg-navy-900 shadow-lg lg:col-span-2"
          : "border-slate-800 bg-navy-900 hover:border-slate-700"
      }`}
    >
      <div>
        {/* Top Metadata Row */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-sky-400">
            {isPrimaryFeatured ? (
              <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <FolderGit2 className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{project.category}</span>
          </span>

          <div className="flex flex-wrap items-center gap-2">
            {isPrimaryFeatured && (
              <span className="rounded-full border border-sky-500/40 bg-sky-500/15 px-2.5 py-0.5 text-xs font-semibold text-sky-300">
                Featured Project
              </span>
            )}
            {project.status && (
              <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2.5 py-0.5 text-xs font-medium text-amber-300">
                {project.status}
              </span>
            )}
            {project.role && (
              <span className="rounded-full border border-slate-700 bg-navy-800 px-2.5 py-0.5 text-xs font-medium text-slate-300">
                Role: {project.role}
              </span>
            )}
          </div>
        </div>

        {/* Title */}
        <h3
          className={`mt-3 font-bold text-white ${
            isPrimaryFeatured ? "text-xl sm:text-2xl" : "text-lg"
          }`}
        >
          {project.title}
        </h3>

        {/* Optional Research Title */}
        {project.researchTitle && (
          <p className="mt-2 rounded-lg border border-slate-800 bg-navy-950/80 p-3 text-xs italic leading-relaxed text-slate-300">
            &ldquo;{project.researchTitle}&rdquo;
          </p>
        )}

        {/* Description */}
        <p className="mt-3 text-sm leading-relaxed text-slate-300">
          {project.description}
        </p>

        {/* Highlights / Key Implementations */}
        <div className="mt-5">
          <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            {project.highlightsLabel}
          </h4>
          <ul
            className={`mt-2.5 grid gap-2 text-sm text-slate-300 ${
              isPrimaryFeatured ? "sm:grid-cols-2" : "grid-cols-1"
            }`}
          >
            {project.highlights.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Technologies & Optional Links */}
      <div className="mt-6 border-t border-slate-800 pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded border border-slate-800 bg-navy-950 px-2 py-0.5 font-mono text-xs text-slate-300"
            >
              {tech}
            </span>
          ))}
        </div>

        {(project.githubUrl || project.liveUrl) && (
          <div className="mt-4 flex items-center gap-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 hover:text-sky-300"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Source Code</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-sky-400 hover:text-sky-300"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-slate-800/80 bg-navy-900/40 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="projects-heading"
          eyebrow="04 / Selected Work"
          title="Featured Projects"
          description="Academic, research, and operational software engineering projects spanning digital forensics, machine learning security, inventory systems, and application development."
        />

        {/* Primary 6 Projects Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {FEATURED_PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Secondary / Additional Hardware Project */}
        <div className="mt-8 rounded-xl border border-slate-800/90 bg-navy-900/70 p-6">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
                <Cpu className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <span>Additional Project • {ADDITIONAL_PROJECT.category}</span>
              </div>
              <h3 className="mt-1.5 text-base font-semibold text-white">
                {ADDITIONAL_PROJECT.title}
              </h3>
              <p className="mt-1 text-sm text-slate-300">
                {ADDITIONAL_PROJECT.description}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5 sm:justify-end">
              {ADDITIONAL_PROJECT.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded border border-slate-800 bg-navy-950 px-2.5 py-1 font-mono text-xs text-slate-400"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1.5 border-t border-slate-800/80 pt-3 text-xs text-slate-400">
            {ADDITIONAL_PROJECT.highlights.map((item) => (
              <span key={item}>• {item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
