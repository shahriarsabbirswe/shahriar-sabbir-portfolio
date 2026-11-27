import React from "react";
import {
  Code2,
  Shield,
  Search,
  Layers,
  Terminal,
  GitBranch,
  Users,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { SKILL_GROUPS, SkillGroup } from "@/data/portfolio";

const ICON_MAP: Record<SkillGroup["iconName"], React.ElementType> = {
  code: Code2,
  shield: Shield,
  search: Search,
  layers: Layers,
  terminal: Terminal,
  gitBranch: GitBranch,
  users: Users,
};

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="border-b border-slate-800/80 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="skills-heading"
          eyebrow="03 / Capabilities"
          title="Technical & Professional Skills"
          description="Structured across programming, cybersecurity, digital forensics, application frameworks, development tools, and team coordination."
        />

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group) => {
            const IconComponent = ICON_MAP[group.iconName];
            return (
              <div
                key={group.category}
                className="rounded-xl border border-slate-800 bg-navy-900 p-6 transition-colors hover:border-slate-700"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-400">
                    <IconComponent className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="text-base font-semibold text-white">
                    {group.category}
                  </h3>
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-slate-800 bg-navy-950 px-2.5 py-1 text-xs font-medium text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
