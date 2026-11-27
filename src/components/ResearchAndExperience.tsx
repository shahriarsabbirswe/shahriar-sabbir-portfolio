import React from "react";
import { FlaskConical, Briefcase, CheckCircle2, Clock } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { RESEARCH_DETAILS, EXPERIENCE_ITEM } from "@/data/portfolio";

export default function ResearchAndExperience() {
  return (
    <>
      {/* RESEARCH SECTION */}
      <section
        id="research"
        aria-labelledby="research-heading"
        className="border-b border-slate-800/80 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="research-heading"
            eyebrow="05 / Undergraduate Thesis"
            title="Research"
          />

          <div className="rounded-xl border border-slate-800 bg-navy-900 p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-wider text-sky-400">
                <FlaskConical className="h-4 w-4" aria-hidden="true" />
                <span>Network Intrusion Detection &amp; Explainable AI</span>
              </div>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-500/40 bg-amber-500/10 px-3 py-1 text-xs font-semibold text-amber-300">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Current Status: {RESEARCH_DETAILS.status}</span>
              </span>
            </div>

            <h3 className="mt-4 text-xl font-bold leading-snug text-white sm:text-2xl">
              {RESEARCH_DETAILS.title}
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
              <div className="rounded-lg border border-slate-800 bg-navy-950/70 p-5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                  Problem Statement
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {RESEARCH_DETAILS.problemStatement}
                </p>
              </div>

              <div className="rounded-lg border border-slate-800 bg-navy-950/70 p-5">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-sky-400">
                  Research Objective
                </h4>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                  {RESEARCH_DETAILS.objective}
                </p>
              </div>
            </div>

            <div className="mt-6 border-t border-slate-800 pt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Dataset, Models &amp; Evaluation Scope
              </h4>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 text-sm text-slate-300 md:grid-cols-2">
                {RESEARCH_DETAILS.methodologyPoints.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* PROFESSIONAL EXPERIENCE SECTION */}
      <section
        id="experience"
        aria-labelledby="experience-heading"
        className="border-b border-slate-800/80 bg-navy-900/40 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="experience-heading"
            eyebrow="06 / Leadership & Operations"
            title="Professional Experience"
          />

          <div className="rounded-xl border border-slate-800 bg-navy-900 p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
              <div>
                <div className="inline-flex items-center gap-2 text-sky-400">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono text-xs font-semibold uppercase tracking-wider">
                    Entrepreneurship &amp; Management
                  </span>
                </div>
                <h3 className="mt-2 text-xl font-bold text-white">
                  {EXPERIENCE_ITEM.role}
                </h3>
                <p className="mt-0.5 text-base font-medium text-sky-400">
                  {EXPERIENCE_ITEM.organization}
                </p>
              </div>

              <span className="inline-block rounded-lg border border-slate-700 bg-navy-800 px-3 py-1 font-mono text-xs font-medium text-slate-300">
                {EXPERIENCE_ITEM.period}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              {EXPERIENCE_ITEM.description}
            </p>

            <div className="mt-6 border-t border-slate-800 pt-5">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Key Responsibilities
              </h4>
              <ul className="mt-3 grid grid-cols-1 gap-2.5 text-sm text-slate-300 sm:grid-cols-2">
                {EXPERIENCE_ITEM.responsibilities.map((resp) => (
                  <li key={resp} className="flex items-start gap-2">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                      aria-hidden="true"
                    />
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
