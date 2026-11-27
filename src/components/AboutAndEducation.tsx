import React from "react";
import { GraduationCap, UserCheck, Languages } from "lucide-react";
import SectionHeading from "./SectionHeading";
import {
  ABOUT_PARAGRAPHS,
  EDUCATION_LIST,
  LANGUAGES,
} from "@/data/portfolio";

export default function AboutAndEducation() {
  return (
    <>
      {/* ABOUT SECTION */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="border-b border-slate-800/80 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="about-heading"
            eyebrow="01 / Background"
            title="About Me"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-4 text-base leading-relaxed text-slate-300 lg:col-span-8">
              {ABOUT_PARAGRAPHS.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Side Highlights Card */}
            <div className="lg:col-span-4">
              <div className="rounded-xl border border-slate-800 bg-navy-900 p-6">
                <div className="flex items-center gap-2.5 text-sky-400">
                  <UserCheck className="h-5 w-5" aria-hidden="true" />
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
                    Core Focus Areas
                  </h3>
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                    <span>Digital Forensics &amp; Evidence Management</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                    <span>Cybersecurity &amp; Vulnerability Assessment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                    <span>OSINT &amp; Ethical Hacking Lab Practice</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                    <span>Full-Stack Web &amp; Application Development</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                    <span>System Analysis &amp; Technical Documentation</span>
                  </li>
                </ul>

                {/* Language Proficiency Compact Block */}
                <div className="mt-6 border-t border-slate-800 pt-5">
                  <div className="flex items-center gap-2 text-sky-400">
                    <Languages className="h-4 w-4" aria-hidden="true" />
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-white">
                      Language Proficiency
                    </h4>
                  </div>
                  <dl className="mt-3 space-y-2 text-sm">
                    {LANGUAGES.map((lang) => (
                      <div
                        key={lang.language}
                        className="flex items-center justify-between"
                      >
                        <dt className="font-medium text-slate-200">
                          {lang.language}
                        </dt>
                        <dd className="text-slate-400">{lang.proficiency}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section
        id="education"
        aria-labelledby="education-heading"
        className="border-b border-slate-800/80 bg-navy-900/40 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="education-heading"
            eyebrow="02 / Academic Credentials"
            title="Education"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {EDUCATION_LIST.map((edu) => (
              <article
                key={edu.degree}
                className="flex flex-col justify-between rounded-xl border border-slate-800 bg-navy-900 p-6 transition-colors hover:border-slate-700"
              >
                <div>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-400">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {edu.degree}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-sky-400">
                    {edu.institution}
                  </p>
                </div>

                <ul className="mt-5 space-y-1.5 border-t border-slate-800 pt-4 text-sm text-slate-300">
                  {edu.details.map((detail) => (
                    <li key={detail} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 rounded-full bg-slate-500" />
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
