import { siteConfig } from "@/data/siteConfig";

export default function ContactPage() {
  return (
    <div className="w-full space-y-8">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
          Contact
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-50 md:text-3xl">
          Say hello
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
          No form yet—just simple, direct ways to reach out. Swap the links
          below with your real email and profiles.
        </p>
      </header>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 text-sm">
          <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
            Primary
          </h2>
          <a
            href={`mailto:${siteConfig.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-accent/90 px-4 py-2 text-sm font-medium text-slate-950 transition hover:bg-accent"
          >
            Email me
          </a>
          <p className="text-xs text-zinc-500">
            Update{" "}
            <code className="rounded bg-zinc-900/70 px-1.5 py-0.5 text-[11px] text-zinc-300">
              src/data/siteConfig.ts
            </code>{" "}
            with your real contact details.
          </p>
        </div>

        <div className="space-y-4 rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 text-sm">
          <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
            Elsewhere
          </h2>
          <ul className="space-y-2 text-sm">
            <li>
              <a
                href={siteConfig.socials.github}
                className="text-zinc-200 hover:text-accent"
              >
                GitHub
              </a>
            </li>
            <li>
              <a
                href={siteConfig.socials.linkedin}
                className="text-zinc-200 hover:text-accent"
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                href={siteConfig.socials.twitter}
                className="text-zinc-200 hover:text-accent"
              >
                X / Twitter
              </a>
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}

