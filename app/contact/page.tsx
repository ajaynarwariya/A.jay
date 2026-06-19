import type { Metadata } from "next";
import { ContactForm } from "@/app/components/contact-form";
import { site, socials } from "@/app/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name}.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <header className="max-w-2xl">
        <p className="text-sm font-medium text-accent">Contact</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">
          Let&apos;s build something together.
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted">
          Have a project, role, or idea in mind? I&apos;m always open to talking about
          machine learning, data, and new opportunities.
        </p>
      </header>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_320px]">
        <div className="order-2 lg:order-1">
          <ContactForm />
        </div>

        <aside className="order-1 space-y-8 lg:order-2">
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted">Email</p>
            <a
              href={`mailto:${site.email}`}
              className="mt-1 block break-all text-sm hover:text-accent"
            >
              {site.email}
            </a>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted">Phone</p>
            <a href={`tel:${site.phone.replace(/\s/g, "")}`} className="mt-1 block text-sm hover:text-accent">
              {site.phone}
            </a>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted">Location</p>
            <p className="mt-1 text-sm">{site.location}</p>
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-muted">Elsewhere</p>
            <ul className="mt-2 space-y-2">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-muted hover:text-accent"
                  >
                    {s.label} <span className="text-muted/70">· {s.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
