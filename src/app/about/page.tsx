import { experience } from "@/data/experience";
import { siteConfig } from "@/data/siteConfig";

export default function AboutPage() {
  return (
    <div className="w-full space-y-10">
      <header className="space-y-3">
        <p className="text-xs uppercase tracking-[0.3em] text-zinc-500">
          About
        </p>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-50 md:text-3xl">
          A quick snapshot of {siteConfig.name}
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-zinc-400">
          This page is wired to simple data files so you can update your story
          without hunting through components. Replace the copy in{" "}
          <code className="rounded bg-zinc-900/70 px-1.5 py-0.5 text-xs text-zinc-300">
            src/data/experience.ts
          </code>{" "}
          and{" "}
          <code className="rounded bg-zinc-900/70 px-1.5 py-0.5 text-xs text-zinc-300">
            src/data/siteConfig.ts
          </code>
          .
        </p>
      </header>

      <section className="grid gap-8 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1.2fr)]">
        <div className="space-y-4 text-sm leading-relaxed text-zinc-300">
          <p>
            I enjoy moving between product thinking, interaction design, and the
            implementation details that make interfaces feel polished and
            alive. This site is meant to be a small, opinionated canvas for
            that overlap.
          </p>
          <p>
            Outside of work projects, I like experimenting with motion,
            generative visuals, and tools that help people understand complex
            systems more intuitively.
          </p>
        </div>

        <div className="space-y-4 rounded-2xl border border-zinc-800 bg-zinc-950/60 p-5 text-sm">
          <h2 className="text-xs font-semibold uppercase tracking-[0.25em] text-zinc-500">
            Experience
          </h2>
          <ul className="space-y-4">
            {experience.map((item) => (
              <li key={item.title + item.company} className="space-y-1.5">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-medium text-zinc-100">
                      {item.title}
                    </p>
                    <p className="text-xs text-zinc-500">{item.company}</p>
                  </div>
                  <p className="text-xs text-zinc-500">{item.period}</p>
                </div>
                <p className="text-xs leading-relaxed text-zinc-400">
                  {item.summary}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

