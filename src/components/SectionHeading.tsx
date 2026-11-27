import React from "react";

interface SectionHeadingProps {
  id: string;
  eyebrow: string;
  title: string;
  description?: string;
}

export default function SectionHeading({
  id,
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="mb-10 max-w-3xl">
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
        {eyebrow}
      </p>
      <h2
        id={id}
        className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
      >
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}
