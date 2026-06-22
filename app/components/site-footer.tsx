import Link from "next/link";
import { nav, site, socials } from "@/app/lib/content";
import { BrandMark } from "@/app/components/brand-mark";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border bg-surface">
      <div className="mx-auto flex max-w-5xl flex-col gap-8 px-6 py-12 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-sm">
          <p className="flex items-center gap-2 font-semibold tracking-tight">
            <BrandMark className="size-6" />
            {site.name}
            <span className="text-accent">.</span>
          </p>
          <p className="mt-2 text-sm text-muted">{site.role} based in {site.location}.</p>
          <Link
            href="/contact"
            className="mt-4 inline-block text-sm font-medium text-accent hover:underline"
          >
            Let&apos;s work together →
          </Link>
        </div>

        <div className="flex gap-12">
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted">Menu</p>
            <ul className="space-y-2 text-sm">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-muted hover:text-foreground">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="mb-3 text-xs font-medium uppercase tracking-wider text-muted">Social</p>
            <ul className="space-y-2 text-sm">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted hover:text-foreground"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-border">
        <p className="mx-auto max-w-5xl px-6 py-5 text-xs text-muted">
          © {new Date().getFullYear()} {site.name}. Built with Next.js &amp; Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
