import {
  Bot,
  BrainCircuit,
  Briefcase,
  Code2,
  Workflow,
  type LucideIcon,
} from "lucide-react";

export type SkillCategory = {
  title: string;
  icon: LucideIcon;
  description: string;
  skills: string[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "AI Automation",
    icon: Workflow,
    description:
      "Designing end-to-end automated workflows that remove repetitive work and connect the tools a business already uses.",
    skills: [
      "Workflow Automation",
      "AI Workflow Design",
      "API Integration",
      "Business Process Automation",
      "n8n",
      "Make",
      "Zapier",
      "Webhooks",
      "Automation Architecture",
    ],
  },
  {
    title: "AI Agents",
    icon: Bot,
    description:
      "Building agents that reason, call tools, and execute multi-step tasks reliably — from support bots to operations copilots.",
    skills: [
      "AI Agent Development",
      "LLM Integration",
      "Prompt Engineering",
      "Tool Calling",
      "Agent Workflows",
      "RAG Concepts",
      "AI APIs",
      "Agent Orchestration",
    ],
  },
  {
    title: "Vibe Coding & Development",
    icon: Code2,
    description:
      "AI-assisted full-stack development: prompt-driven builds, rapid prototyping, and iterative shipping of real products.",
    skills: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Python",
      "REST APIs",
      "Git",
      "GitHub",
      "Database Fundamentals",
    ],
  },
  {
    title: "AI Development",
    icon: BrainCircuit,
    description:
      "Shipping LLM-powered features — chatbots, assistants, and content systems — grounded in real product requirements.",
    skills: [
      "OpenAI APIs",
      "Claude APIs",
      "Gemini APIs",
      "LLM Applications",
      "AI Chatbots",
      "AI Assistants",
      "AI Content Systems",
    ],
  },
  {
    title: "Business & Productivity",
    icon: Briefcase,
    description:
      "Translating messy operations into clear, measurable systems — because automation only matters when it moves a business metric.",
    skills: [
      "Business Process Optimization",
      "Productivity Systems",
      "Digital Operations",
      "Workflow Analysis",
      "Data Management",
    ],
  },
];

export const currentlyExploring = [
  "Multi-agent orchestration",
  "RAG pipelines",
  "Data analytics with Python",
  "AI SaaS architecture",
] as const;
