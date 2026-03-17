"use client";

import Image from "next/image";
import { useState } from "react";
import { motion } from "framer-motion";
import { projects } from "@/data/projects";

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  const [flipped, setFlipped] = useState(false);
  const isSoundCanvas = project.title === "SoundCanvas";

  const handleViewClick = () => {
    if (isSoundCanvas) {
      setFlipped((prev) => !prev);
    } else if (project.link) {
      window.open(project.link, "_blank");
    }
  };

  const rotation = isSoundCanvas && flipped ? 180 : 0;

  return (
    <div className="relative" style={{ perspective: isSoundCanvas ? 1000 : "none", aspectRatio: "16 / 9" }}>
      <motion.article
        className="group absolute inset-0 flex flex-col justify-between rounded-2xl border border-tea-green/80 bg-white/70 p-5 shadow-[0_10px_30px_rgba(34,87,122,0.05)] transition hover:border-mint-leaf hover:shadow-[0_16px_45px_rgba(34,87,122,0.12)]"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: rotation }}
        transition={{ duration: 0.45, ease: "easeInOut" }}
      >
        {/* Front face */}
        <div
          className="flex flex-1 flex-col justify-between"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="space-y-3">
            <h2 className="text-base font-semibold text-baltic">
              {project.title}
            </h2>
            <p className="whitespace-pre-line text-sm leading-relaxed text-baltic/80">
              {project.description}
            </p>
          </div>
          {/* Bottom row – only on front */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-baltic/80">
            <span className="flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-mint-leaf/90 px-2 py-1 text-[11px] text-baltic"
                >
                  {t}
                </span>
              ))}
            </span>
            {project.link && (
              <button
                type="button"
                onClick={handleViewClick}
                className="text-[11px] font-medium uppercase tracking-[0.18em] text-tropical hover:text-mint-leaf"
              >
                {isSoundCanvas ? "View" : "View"}
              </button>
            )}
          </div>
        </div>

        {/* Back face – only for SoundCanvas: image with even padding + Back bubble */}
        {isSoundCanvas && (
          <div
            className="absolute inset-0 overflow-hidden rounded-2xl"
            style={{
              transform: "rotateY(180deg)",
              backfaceVisibility: "hidden",
            }}
          >
            <div
              className="absolute overflow-hidden rounded-xl bg-black"
              style={{ inset: 5 }}
            >
              <Image
                src="/soundcanvas.png"
                alt="SoundCanvas screenshot"
                width={1024}
                height={580}
                className="absolute left-0 top-0 w-full h-auto"
              />
              <button
                type="button"
                onClick={handleViewClick}
                className="absolute bottom-3 right-3 rounded-full bg-tropical px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-white shadow-sm hover:bg-mint-leaf"
              >
                Back
              </button>
            </div>
          </div>
        )}
      </motion.article>
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <div className="w-full space-y-8">
      <header className="space-y-2">
        <h1 className="text-2xl font-semibold tracking-tight text-baltic md:text-3xl">
          Projects
        </h1>
        <p className="max-w-2xl text-sm leading-relaxed text-baltic/70">
          Some of my favorite projects!
        </p>
      </header>
      <section className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </section>
    </div>
  );
}

