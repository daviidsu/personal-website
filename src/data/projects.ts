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
    title: "Hand Gesture Robot",
    description:
      "Hand gesture-based robotic control system that translates human hand movements into intuitive robot actions for more natural human-robot interaction.",
    tech: ["Python", "MuJoCo", "Robosuite", "ML"],
    role: "Software Engineer · Los Angeles, CA",
    year: "Jun 2025 – Present",
    link: "https://github.com/daviidsu/hand-gesture-robot",
  },
  {
    title: "Clothesline",
    description:
      "Student marketplace app built in Flutter, created as a founding developer in close collaboration with designers and product to ship core buying and selling flows.",
    tech: ["Flutter", "Dart", "Firebase"],
    role: "Founding Developer · Los Angeles, CA",
    year: "Sep 2024 – Jan 2025",
    link: "https://www.instagram.com/clotheslineucla/",
  },
  {
    title: "SoundCanvas",
    description:
      "Full-stack React experience that turns visual moodboards into playlists by combining image understanding with ChatGPT and Spotify APIs.\n\n(No longer deployed)",
    tech: ["React", "Node.js", "ChatGPT API", "Spotify API"],
    role: "Full-Stack Engineer · Los Angeles, CA",
    year: "Mar 2025 – Apr 2025",
    link: "#",
  },
  {
    title: "UCLA Swipe Tracker",
    description:
      "Meal-swipe tracking web app built with React, Next.js, and Firebase to help students understand and manage their dining plan usage.",
    tech: ["React", "Next.js", "Firebase", "Figma"],
    role: "Founder & Full-Stack Developer · Los Angeles, CA",
    year: "Jan 2024 – Apr 2024",
    link: "https://github.com/EideenMoz/swiper-no-swiping/",
  },
];

