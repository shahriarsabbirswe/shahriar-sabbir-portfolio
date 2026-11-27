import React from "react";
import {
  Mail,
  Phone,
  Linkedin,
  Github,
  Terminal,
  ExternalLink,
  MapPin,
} from "lucide-react";
import SectionHeading from "./SectionHeading";
import { PERSONAL_INFO } from "@/data/portfolio";

export default function ContactAndFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      {/* CONTACT SECTION */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            id="contact-heading"
            eyebrow="07 / Get In Touch"
            title="Contact"
            description="Open to Cybersecurity & Software Engineering Internships and Entry-Level Full-Time Opportunities. Feel free to reach out directly via email, phone, or professional profiles."
          />

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Direct Email & Phone Card */}
            <div className="rounded-xl border border-slate-800 bg-navy-900 p-6 sm:p-8 lg:col-span-7">
              <h3 className="text-lg font-semibold text-white">
                Direct Communication
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                For internship inquiries, entry-level software or cybersecurity roles, or project discussions, email is the fastest way to reach me.
              </p>

              <div className="mt-6 space-y-4">
                <a
                  href={`mailto:${PERSONAL_INFO.email}`}
                  className="flex items-center justify-between rounded-lg border border-slate-800 bg-navy-950 p-4 transition-colors hover:border-sky-500/50"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-400">
                      <Mail className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        Email
                      </p>
                      <p className="text-sm font-semibold text-white sm:text-base">
                        {PERSONAL_INFO.email}
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 text-slate-500"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PERSONAL_INFO.phoneHref}
                  className="flex items-center justify-between rounded-lg border border-slate-800 bg-navy-950 p-4 transition-colors hover:border-sky-500/50"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-sky-500/30 bg-sky-500/10 text-sky-400">
                      <Phone className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                        Phone
                      </p>
                      <p className="text-sm font-semibold text-white sm:text-base">
                        {PERSONAL_INFO.phoneDisplay}
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 text-slate-500"
                    aria-hidden="true"
                  />
                </a>

                <div className="flex items-center gap-3.5 rounded-lg border border-slate-800/80 bg-navy-950/60 p-4">
                  <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 bg-navy-900 text-sky-400">
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                      Current Location
                    </p>
                    <p className="text-sm text-slate-300">
                      {PERSONAL_INFO.location}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Online Profiles Card */}
            <div className="rounded-xl border border-slate-800 bg-navy-900 p-6 sm:p-8 lg:col-span-5">
              <h3 className="text-lg font-semibold text-white">
                Technical &amp; Professional Profiles
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Review my code repositories, cybersecurity practice progress, and academic network.
              </p>

              <div className="mt-6 space-y-3">
                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-slate-800 bg-navy-950 p-4 transition-colors hover:border-sky-500/50"
                >
                  <div className="flex items-center gap-3">
                    <Linkedin className="h-5 w-5 text-sky-400" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-white">LinkedIn</p>
                      <p className="text-xs text-slate-400">
                        linkedin.com/in/shahriar-sabbir
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 text-slate-500"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-slate-800 bg-navy-950 p-4 transition-colors hover:border-sky-500/50"
                >
                  <div className="flex items-center gap-3">
                    <Github className="h-5 w-5 text-sky-400" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-white">GitHub</p>
                      <p className="text-xs text-slate-400">
                        github.com/shahriarsabbirswe
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 text-slate-500"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href={PERSONAL_INFO.tryhackme}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-lg border border-slate-800 bg-navy-950 p-4 transition-colors hover:border-sky-500/50"
                >
                  <div className="flex items-center gap-3">
                    <Terminal className="h-5 w-5 text-sky-400" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-semibold text-white">
                        TryHackMe
                      </p>
                      <p className="text-xs text-slate-400">
                        tryhackme.com/p/ShahriarSabbir
                      </p>
                    </div>
                  </div>
                  <ExternalLink
                    className="h-4 w-4 text-slate-500"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-800/80 bg-navy-900/60 py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div>
            <p className="text-sm font-semibold text-white">
              {PERSONAL_INFO.fullName}
            </p>
            <p className="text-xs text-slate-400">{PERSONAL_INFO.title}</p>
            <p className="mt-2 text-xs text-slate-500">
              &copy; {currentYear} {PERSONAL_INFO.fullName}. All rights reserved.
            </p>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-sky-400"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
              <span>LinkedIn</span>
            </a>
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-sky-400"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <a
              href={PERSONAL_INFO.tryhackme}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TryHackMe"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-sky-400"
            >
              <Terminal className="h-4 w-4" aria-hidden="true" />
              <span>TryHackMe</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
