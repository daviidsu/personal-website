export type Project = {
  title: string;
  description: string;
  tech: string[];
  role: string;
  year: string;
  link?: string;
};

export const projects: Project[] = [
  {
    title: "Motion-Driven Portfolio",
    description:
      "A 3D-enhanced personal site exploring subtle motion, depth, and playful interactions while keeping content front and center.",
    tech: ["Next.js", "TypeScript", "React Three Fiber", "Framer Motion"],
    role: "Design & Development",
    year: "2026",
    link: "#",
  },
  {
    title: "Interactive Data Story",
    description:
      "Scroll-based narrative visualizing data as an explorable landscape, blending storytelling with rich interaction.",
    tech: ["React", "D3", "GSAP"],
    role: "Front-end Engineering",
    year: "2025",
    link: "#",
  },
  {
    title: "Experimental UI Lab",
    description:
      "A collection of small interface experiments – micro-interactions, generative visuals, and tiny tools.",
    tech: ["TypeScript", "Next.js", "WebGL"],
    role: "R&D",
    year: "2024",
    link: "#",
  },
];

