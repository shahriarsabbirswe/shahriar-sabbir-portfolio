import React from "react";
import Image from "next/image";
import {
  ArrowDownRight,
  Download,
  Mail,
  Linkedin,
  Github,
  Terminal,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative border-b border-slate-800/80 bg-gradient-to-b from-navy-900 via-navy-950 to-navy-950 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Content Column */}
          <div className="lg:col-span-8">
            {/* Availability Banner */}
            <div className="mb-6 inline-flex items-start sm:items-center gap-2.5 rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-2 text-xs sm:text-sm font-medium text-sky-300">
              <CheckCircle2
                className="mt-0.5 sm:mt-0 h-4 w-4 shrink-0 text-sky-400"
                aria-hidden="true"
              />
              <span>{PERSONAL_INFO.availabilityStatement}</span>
            </div>

            {/* Name & Title */}
            <h1
              id="hero-heading"
              className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:leading-[1.15]"
            >
              {PERSONAL_INFO.displayName}
            </h1>

            <p className="mt-3 text-lg font-semibold text-sky-400 sm:text-2xl">
              {PERSONAL_INFO.title}
            </p>

            <p className="mt-1.5 font-mono text-xs sm:text-sm text-slate-400">
              {PERSONAL_INFO.subtitle}
            </p>

            {/* Introduction */}
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300">
              {PERSONAL_INFO.heroIntro}
            </p>

            {/* Location */}
            <div className="mt-4 flex items-center gap-2 text-sm text-slate-400">
              <MapPin className="h-4 w-4 shrink-0 text-sky-400" aria-hidden="true" />
              <span>{PERSONAL_INFO.location}</span>
            </div>

            {/* Primary CTA Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-5 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-sky-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950"
              >
                <span>Explore My Projects</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              {PERSONAL_INFO.cvAvailable ? (
                <a
                  href={PERSONAL_INFO.cvPath}
                  download="Shahriar_Sabbir_CV.pdf"
                  className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-navy-800 px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-sky-500/50 hover:bg-navy-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
                >
                  <Download className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
              ) : (
                <button
                  type="button"
                  disabled
                  className="inline-flex cursor-not-allowed items-center gap-2 rounded-lg border border-slate-800 bg-navy-900 px-5 py-2.5 text-sm font-semibold text-slate-500"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>CV Available Soon</span>
                </button>
              )}

              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-700 bg-transparent px-5 py-2.5 text-sm font-semibold text-slate-200 transition-colors hover:border-sky-500/50 hover:text-sky-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <Mail className="h-4 w-4 text-sky-400" aria-hidden="true" />
                <span>Contact Me</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-slate-800/80 pt-6">
              <span className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Profiles:
              </span>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-sky-400"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-sky-400"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.tryhackme}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TryHackMe Profile"
                className="inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-sky-400"
              >
                <Terminal className="h-4 w-4" aria-hidden="true" />
                <span>TryHackMe</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                aria-label="Send Email"
                className="inline-flex items-center gap-1.5 text-sm text-slate-300 transition-colors hover:text-sky-400"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Email</span>
              </a>
            </div>
          </div>

          {/* Right Portrait Column */}
          <div className="flex justify-center lg:col-span-4 lg:justify-end">
            <div className="relative w-full max-w-[280px] sm:max-w-[310px]">
              <div className="overflow-hidden rounded-2xl border border-slate-800 bg-navy-800 p-2 shadow-xl">
                {PERSONAL_INFO.hasProfilePhoto ? (
                  <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-xl bg-navy-900">
                    <Image
                      src={PERSONAL_INFO.profilePhotoPath}
                      alt="Md. Abu Shahriar Sabbir — Cybersecurity & Digital Forensics Enthusiast"
                      fill
                      priority
                      sizes="(max-width: 768px) 280px, 310px"
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-square w-full items-center justify-center rounded-xl bg-navy-900">
                    <span className="text-4xl font-bold tracking-wider text-sky-400">
                      SS
                    </span>
                  </div>
                )}
                <div className="mt-3 px-2 pb-1">
                  <p className="text-xs font-medium text-slate-300">
                    {PERSONAL_INFO.university}
                  </p>
                  <p className="text-xs text-slate-400">
                    {PERSONAL_INFO.academicStatus} • {PERSONAL_INFO.subtitle.split("|")[1]?.trim()}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
