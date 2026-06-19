import type { Metadata } from "next";
import {
  certifications,
  education,
  experience,
  site,
  stack,
  story,
} from "@/app/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: `About ${site.name}, ${site.role}.`,
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      {/* Intro */}
      <header className="max-w-2xl">
        <p className="text-sm font-medium text-accent">About me</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">
          {site.role} building scalable, efficient software.
        </h1>
        <div className="mt-6 space-y-4 text-lg leading-8 text-muted">
          {story.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </header>

      {/* My Stack */}
      <section className="mt-20">
        <h2 className="text-2xl font-semibold tracking-tight">My stack</h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stack.map((group) => (
            <div key={group.category} className="rounded-2xl border border-border bg-surface p-5">
              <h3 className="text-sm font-medium text-accent">{group.category}</h3>
              <ul className="mt-3 space-y-1.5">
                {group.items.map((item) => (
                  <li key={item} className="text-sm text-muted">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Experience timeline */}
      <section className="mt-20">
        <h2 className="text-2xl font-semibold tracking-tight">Experience</h2>
        <ol className="mt-8 space-y-10 border-l border-border pl-6">
          {experience.map((job, i) => (
            <li key={`${job.company}-${job.period}`} className="relative">
              <span className="absolute -left-[31px] top-1 grid size-6 place-items-center rounded-full border border-border bg-background text-xs font-medium text-accent">
                {i + 1}
              </span>
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <p className="font-medium">
                  {job.role} <span className="text-muted">· {job.company}</span>
                </p>
                <p className="text-sm text-muted">{job.period}</p>
              </div>
              <p className="text-sm text-muted">{job.location}</p>
              <ul className="mt-3 space-y-1.5">
                {job.highlights.map((h, j) => (
                  <li key={j} className="flex gap-2 text-sm leading-6 text-muted">
                    <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                    {h}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </section>

      {/* Education + Certifications */}
      <section className="mt-20 grid gap-12 sm:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Education</h2>
          <ul className="mt-6 space-y-5">
            {education.map((e) => (
              <li key={e.degree}>
                <p className="font-medium">{e.degree}</p>
                <p className="text-sm text-muted">{e.school}</p>
                <p className="text-sm text-muted">{e.year}</p>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">Certifications</h2>
          <ul className="mt-6 space-y-3">
            {certifications.map((c) => (
              <li
                key={c.name}
                className="flex items-center justify-between gap-4 border-b border-border pb-3 text-sm"
              >
                <span>{c.name}</span>
                <span className="shrink-0 text-muted">{c.issuer}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
