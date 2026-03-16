import { siteConfig } from "@/data/siteConfig";
import { HeroCanvas } from "@/components/HeroCanvas";

export default function Home() {
  return (
    <div className="relative grid w-full gap-12 md:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)]">
      <HeroCanvas />
      <section className="space-y-6">
        <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
          Portfolio
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 md:text-4xl">
          {siteConfig.name}
        </h1>
        <p className="text-lg text-zinc-300">{siteConfig.tagline}</p>
        <p className="max-w-xl text-sm leading-relaxed text-zinc-400">
          This is a motion-forward space to share work, experiments, and things
          I&apos;m currently exploring. The content here is placeholder copy
          you can customize to tell your own story.
        </p>
        <div className="flex flex-wrap gap-4 pt-2 text-sm text-zinc-300">
          <a
            href="/projects"
            className="rounded-full bg-accent/90 px-4 py-2 font-medium text-slate-950 transition hover:bg-accent"
          >
            View projects
          </a>
          <a
            href="/about"
            className="rounded-full border border-zinc-700 px-4 py-2 text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-900/60"
          >
            About me
          </a>
        </div>
      </section>
      <section className="rounded-3xl border border-zinc-800 bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 px-6 py-6 text-sm text-zinc-300">
        <div className="mb-4 flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-[0.25em] text-zinc-500">
            Snapshot
          </span>
          <span className="rounded-full bg-zinc-900 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-zinc-400">
            Placeholder
          </span>
        </div>
        <ul className="space-y-4">
          <li className="flex items-start justify-between gap-6">
            <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">
              Role
            </span>
            <span className="text-right text-zinc-200">
              {siteConfig.title}
            </span>
          </li>
          <li className="flex items-start justify-between gap-6">
            <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">
              Location
            </span>
            <span className="text-right text-zinc-200">
              {siteConfig.location}
            </span>
          </li>
          <li className="flex items-start justify-between gap-6">
            <span className="text-xs uppercase tracking-[0.2em] text-zinc-500">
              Contact
            </span>
            <span className="flex flex-col items-end gap-1 text-right">
              <a
                className="text-zinc-200 hover:text-accent"
                href={`mailto:${siteConfig.email}`}
              >
                {siteConfig.email}
              </a>
              <span className="text-xs text-zinc-500">
                Update this to your real email.
              </span>
            </span>
          </li>
        </ul>
      </section>
    </div>
  );
}
