import type { Metadata } from "next";
import Link from "next/link";
import { projects, site } from "@/app/lib/content";

export const metadata: Metadata = {
  title: "Projects",
  description: `Machine learning projects by ${site.name}.`,
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <header className="max-w-2xl">
        <p className="text-sm font-medium text-accent">Projects</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">
          Things I&apos;ve built with data.
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted">
          A selection of machine learning projects — from data cleaning and EDA through
          model training, tuning, and evaluation.
        </p>
      </header>

      <div className="mt-12 space-y-6">
        {projects.map((project) => (
          <article
            key={project.slug}
            className="rounded-2xl border border-border bg-surface p-6 sm:p-8"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
              <h2 className="text-xl font-semibold tracking-tight">{project.title}</h2>
              {project.link ? (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 text-sm font-medium text-accent hover:underline"
                >
                  View project →
                </a>
              ) : null}
            </div>

            <p className="mt-3 max-w-2xl text-sm leading-7 text-muted">{project.summary}</p>

            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {project.highlights.map((h, i) => (
                <li key={i} className="flex gap-2 text-sm leading-6 text-muted">
                  <span className="mt-2 size-1 shrink-0 rounded-full bg-accent" />
                  {h}
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-md bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent"
                >
                  {t}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 rounded-2xl border border-dashed border-border p-8 text-center">
        <p className="text-muted">More projects on the way.</p>
        <Link
          href="/contact"
          className="mt-3 inline-block text-sm font-medium text-accent hover:underline"
        >
          Want to collaborate? Get in touch →
        </Link>
      </div>
    </div>
  );
}
