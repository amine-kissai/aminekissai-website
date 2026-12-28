import { en } from "./en";
import { fr } from "./fr";

export type { Article, Section } from "./types";

export const articles = { en, fr };

type Picture = { src: string; width: number; height: number; generated?: boolean };

/** The picture of each project, on its card and at the top of its article. */
export const pictures: Record<string, Picture> = {
  "virtual-sensors": { src: "/images/carla-drive.webp", width: 1200, height: 694 },
  "system-validation-assistant": { src: "/images/agentic-ai.webp", width: 1400, height: 788, generated: true },
  "multi-agent-v-cycle": { src: "/images/physical-ai.webp", width: 1400, height: 933, generated: true },
  "sumo-agent-studio": { src: "/images/traffic.svg", width: 1400, height: 788 },
  "traffic-simulation-copilot": { src: "/images/counting.svg", width: 1400, height: 788 },
  "robot-walking": { src: "/images/robot.webp", width: 1260, height: 660 },
  "hermes-agents": { src: "/images/hermes.svg", width: 1400, height: 788 },
  overtime: { src: "/images/overtime.webp", width: 1280, height: 720 },
  "this-website": { src: "/images/website.svg", width: 1400, height: 788 },
  "vehicle-counting": { src: "/images/vehicle-count.webp", width: 1280, height: 720 },
  "terminal-chat": { src: "/images/terminal.svg", width: 1400, height: 788 },
  "travel-mode-choice": { src: "/images/travel.svg", width: 1400, height: 788 },
};

export const labels = {
  en: { generated: "Illustration generated with AI.", others: "Other projects" },
  fr: { generated: "Illustration générée par IA.", others: "Autres projets" },
};
