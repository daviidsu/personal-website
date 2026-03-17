"use client";

import Image from "next/image";
import { useState } from "react";

function CopyText({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  function handleCopy() {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 300);
  }
  return (
    <button
      onClick={handleCopy}
      className="cursor-pointer text-baltic transition hover:text-tropical"
    >
      {copied ? <span className="text-tropical">Copied!</span> : value}
    </button>
  );
}
import { motion } from "framer-motion";
import { siteConfig } from "@/data/siteConfig";
import { projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { HomeBubbles } from "@/components/HomeBubbles";

// ─── Project card (kept from /projects page) ───────────────────────────────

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
    <div
      className="relative"
      style={{ perspective: isSoundCanvas ? 1000 : "none", aspectRatio: "16 / 9" }}
    >
      <motion.article
        className="group absolute inset-0 flex flex-col justify-between rounded-2xl border border-tea-green/80 bg-white/70 p-6 shadow-[0_10px_30px_rgba(34,87,122,0.05)] transition hover:border-mint-leaf hover:shadow-[0_16px_45px_rgba(34,87,122,0.12)]"
        style={{ transformStyle: "preserve-3d" }}
        animate={{ rotateY: rotation }}
        transition={{ duration: 0.45, ease: "easeInOut" }}
      >
        {/* Front face */}
        <div className="flex flex-1 flex-col justify-between" style={{ backfaceVisibility: "hidden" }}>
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-baltic">{project.title}</h3>
            <p className="whitespace-pre-line text-base leading-relaxed text-baltic/80">
              {project.description}
            </p>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm text-baltic/80">
            <span className="flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span key={t} className="rounded-full bg-mint-leaf/90 px-3 py-1 text-xs text-baltic">
                  {t}
                </span>
              ))}
            </span>
            {project.link && (
              <button
                type="button"
                onClick={handleViewClick}
                className="text-xs font-medium uppercase tracking-[0.18em] text-tropical hover:text-mint-leaf"
              >
                View
              </button>
            )}
          </div>
        </div>

        {/* Back face – SoundCanvas only */}
        {isSoundCanvas && (
          <div
            className="absolute inset-0 overflow-hidden rounded-2xl"
            style={{ transform: "rotateY(180deg)", backfaceVisibility: "hidden" }}
          >
            <div className="absolute overflow-hidden rounded-xl bg-black" style={{ inset: 5 }}>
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

// ─── Page ──────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <div>
      {/* ── HOME ─────────────────────────────────────────────────────── */}
      <section
        id="home"
        className="relative flex min-h-screen items-center pt-16"
      >
        <HomeBubbles />
        <div className="relative z-10 mx-auto grid w-full max-w-5xl items-center gap-16 px-6 md:grid-cols-[minmax(0,2fr)_minmax(0,1.4fr)]">
          <div className="space-y-8">
            <h1 className="mt-1 text-4xl font-semibold tracking-tight text-baltic md:text-5xl">
              Hi, I'm David!
            </h1>
            <p className="text-xl text-baltic/80">{siteConfig.tagline}</p>
            <p className="max-w-xl text-base leading-relaxed text-baltic/70">
              Incoming @ Amazon
              <br />
              Previously @ River of Life Foundation
            </p>

            <div className="flex flex-wrap gap-4 pt-2 text-base text-baltic">
              <a
                href="#projects"
                className="rounded-full bg-tropical px-5 py-2.5 font-medium text-white shadow-sm transition hover:bg-mint-leaf"
              >
                View projects
              </a>
              <a
                href="#about"
                className="rounded-full border border-mint-leaf/60 px-5 py-2.5 text-baltic/80 transition hover:border-mint-leaf hover:bg-tea-green/60"
              >
                About me
              </a>
            </div>
          </div>

          <div className="rounded-3xl border border-tea-green/80 bg-white px-7 py-7 text-base text-baltic self-center">
            <div className="mb-5 flex items-center">
              <span className="rounded-full bg-mint-leaf px-3.5 py-1.5 text-xs uppercase tracking-[0.24em] text-baltic">
                Snapshot
              </span>
            </div>
            <ul className="grid grid-cols-[auto_1fr] gap-x-8 gap-y-5">
              <span className="self-center text-xs uppercase tracking-[0.2em] text-baltic/60">Role</span>
              <span className="text-baltic">{siteConfig.title}</span>
              <span className="self-center text-xs uppercase tracking-[0.2em] text-baltic/60">Location</span>
              <span className="text-baltic">{siteConfig.location}</span>
              <span className="self-center text-xs uppercase tracking-[0.2em] text-baltic/60">Contact</span>
              <a className="text-baltic hover:text-tropical" href={`mailto:${siteConfig.email}`}>
                {siteConfig.email}
              </a>
            </ul>
          </div>
        </div>
      </section>

      {/* ── PROJECTS ─────────────────────────────────────────────────── */}
      <section
        id="projects"
        className="flex min-h-screen items-center py-16"
      >
        <div className="mx-auto w-full max-w-5xl space-y-8 px-6">
          <header className="space-y-3">
            <h2 className="text-3xl font-semibold tracking-tight text-baltic md:text-4xl">Projects</h2>
            <p className="max-w-2xl text-base leading-relaxed text-baltic/70">Some of my favorite projects!</p>
          </header>
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────────────────────── */}
      <section
        id="about"
        className="flex min-h-screen items-center py-16"
      >
        <div className="mx-auto w-full max-w-5xl space-y-10 px-6">
          <header className="space-y-3">
            <h2 className="text-3xl font-semibold tracking-tight text-baltic md:text-4xl">
              About Me
            </h2>
          </header>
          <div className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
            <div className="overflow-hidden rounded-2xl">
              <Image
                src="/profile.png"
                alt="David Su"
                width={800}
                height={800}
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="space-y-5 text-base leading-relaxed text-baltic/80">
              <p>
               Originally from Seattle and the Bay Area, I've always been interested in technology and 
               the possibilities it can bring to people's lives. I built my first computer when I was 13, 
               and I've always enjoyed being creative and tinkering.
              </p>
              <p>
               Nowadays I bring that curious mentality with me to my work, helping me tackle whatever challenges
               come my way. I love to solve problems by building creative solutions, and I'm always looking
               for new opportunities to learn and grow.
              </p>
              <p>
                Outside of work projects, I love playing sports, DJing new gigs, hiking, and trying new recipes!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── CONTACT ──────────────────────────────────────────────────── */}
      <section
        id="contact"
        className="flex min-h-screen items-center py-16"
      >
        <div className="mx-auto w-full max-w-5xl space-y-8 px-6">
          <header className="space-y-3">
            <p className="text-sm uppercase tracking-[0.3em] text-baltic/60">Contact</p>
            <h2 className="text-3xl font-semibold tracking-tight text-baltic md:text-4xl">Say hello</h2>
            <p className="max-w-2xl text-base leading-relaxed text-baltic/70">
              Feel free to reach out!
            </p>
          </header>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="space-y-5 rounded-2xl border border-tea-green/80 bg-white/70 p-6 text-base">
              <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-baltic/60">Primary</h3>
              <ul className="space-y-3 text-base">
                <li>
                  <CopyText value={siteConfig.email} />
                </li>
                <li>
                  <CopyText value={siteConfig.phone} />
                </li>
              </ul>
            </div>
            <div className="space-y-5 rounded-2xl border border-tea-green/80 bg-white/70 p-6 text-base">
              <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-baltic/60">Elsewhere</h3>
              <ul className="space-y-3 text-base">
                <li><a href={siteConfig.socials.github} className="text-baltic hover:text-tropical">GitHub</a></li>
                <li><a href={siteConfig.socials.linkedin} className="text-baltic hover:text-tropical">LinkedIn</a></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
