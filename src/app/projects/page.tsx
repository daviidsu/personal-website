import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <div className="w-full space-y-8">
      <header className="space-y-2">
        <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
          Selected Work
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-50 md:text-3xl">
          Projects
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
          A small, curated set of projects. Replace these entries with your own
          work by editing{" "}
          <code className="rounded bg-zinc-900/70 px-1.5 py-0.5 text-xs text-zinc-300">
            src/data/projects.ts
          </code>
          .
        </p>
      </header>
      <section className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <article
            key={project.title}
            className="group flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 shadow-[0_0_0_1px_rgba(15,23,42,0.4)] transition hover:border-accent/70 hover:shadow-[0_16px_45px_rgba(15,23,42,0.5)]"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-base font-semibold text-zinc-50">
                  {project.title}
                </h2>
                <span className="rounded-full bg-zinc-900 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-zinc-500">
                  {project.year}
                </span>
              </div>
              <p className="text-sm leading-relaxed text-zinc-400">
                {project.description}
              </p>
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-zinc-400">
              <span className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-zinc-900 px-2 py-1 text-[11px] text-zinc-300"
                  >
                    {t}
                  </span>
                ))}
              </span>
              {project.link && (
                <a
                  href={project.link}
                  className="text-[11px] font-medium uppercase tracking-[0.18em] text-accent hover:text-sky-300"
                >
                  View
                </a>
              )}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

