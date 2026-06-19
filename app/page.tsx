import Link from "next/link";
import { experience, projects, site, socials, stack } from "@/app/lib/content";

export default function Home() {
  const featured = projects.filter((p) => p.featured);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="glow pointer-events-none absolute inset-x-0 top-0 h-80" />
        <div className="mx-auto max-w-5xl px-6 pb-16 pt-20 sm:pt-28">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-muted">
            <span className="size-1.5 rounded-full bg-accent" />
            Available for opportunities · {site.location}
          </span>

          <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-6xl">
            Hi, I&apos;m {site.name.split(" ")[0]} — I build software that turns{" "}
            <span className="text-accent">data into decisions</span>.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-muted">{site.tagline}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href="/contact"
              className="rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-accent-fg transition-opacity hover:opacity-90"
            >
              Get in touch
            </Link>
            <Link
              href="/projects"
              className="rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:bg-surface"
            >
              Browse projects
            </Link>
          </div>

          <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-muted">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-accent"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Stack preview */}
      <section className="mx-auto max-w-5xl px-6 py-12">
        <div className="flex flex-wrap gap-2">
          {stack.flatMap((g) => g.items).map((item) => (
            <span
              key={item}
              className="rounded-full border border-border bg-surface px-3 py-1 text-sm text-muted"
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* Featured projects */}
      <section className="mx-auto max-w-5xl px-6 py-12">
        <div className="mb-8 flex items-end justify-between">
          <div>
            <p className="text-sm font-medium text-accent">Featured work</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
              Selected projects
            </h2>
          </div>
          <Link href="/projects" className="text-sm font-medium text-muted hover:text-foreground">
            View all →
          </Link>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {featured.map((project) => (
            <Link
              key={project.slug}
              href="/projects"
              className="group rounded-2xl border border-border bg-surface p-6 transition-colors hover:border-accent/40"
            >
              <h3 className="text-lg font-semibold tracking-tight group-hover:text-accent">
                {project.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted">{project.summary}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tech.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-accent/10 px-2 py-0.5 text-xs font-medium text-accent"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Experience snapshot */}
      <section className="mx-auto max-w-5xl px-6 py-12">
        <div className="mb-8">
          <p className="text-sm font-medium text-accent">Experience</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">Where I&apos;ve worked</h2>
        </div>
        <ul className="space-y-4">
          {experience.map((job) => (
            <li
              key={`${job.company}-${job.period}`}
              className="flex flex-col gap-1 rounded-xl border border-border bg-surface p-5 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <p className="font-medium">{job.role}</p>
                <p className="text-sm text-muted">{job.company} · {job.location}</p>
              </div>
              <p className="text-sm text-muted">{job.period}</p>
            </li>
          ))}
        </ul>
        <Link
          href="/about"
          className="mt-6 inline-block text-sm font-medium text-accent hover:underline"
        >
          More about me →
        </Link>
      </section>
    </div>
  );
}
