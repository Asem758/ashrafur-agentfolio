import { Facebook, Github, Linkedin, type LucideIcon } from "lucide-react";

export const site = {
  name: "Ashrafur Rahman",
  brand: "Ashrafur",
  role: "AI Automation Expert & Vibe Coding Developer",
  tagline:
    "Building smarter workflows with AI, automation, and modern software development.",
  email: "ashrafurasem@gmail.com",
  phone: "+8801627774484",
  phoneDisplay: "+880 1627 774484",
  address: ["Road No. 31, Rupnagar R/A", "Dhaka-1216, Bangladesh"],
  location: "Dhaka, Bangladesh",
} as const;

export type Social = { label: string; href: string; icon: LucideIcon };

export const socials: Social[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/ashrafur-rahman-asem/",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/Asem758",
    icon: Github,
  },
  {
    label: "Facebook",
    href: "https://www.facebook.com/ashrafur.asem",
    icon: Facebook,
  },
];

export const navLinks = [
  { to: "/", label: "Home", exact: true },
  { to: "/about", label: "About" },
  { to: "/projects", label: "Projects" },
  { to: "/skills", label: "Skills" },
  { to: "/blog", label: "Blog" },
  { to: "/contact", label: "Contact" },
] as const;

export const stats = [
  { value: 20, suffix: "+", label: "AI Projects Built" },
  { value: 35, suffix: "+", label: "Workflows Automated" },
  { value: 12, suffix: "+", label: "AI Tools & APIs Integrated" },
  { value: 100, suffix: "%", label: "Commitment to Delivery" },
] as const;

export const marqueeItems = [
  "AI Automation",
  "AI Agents",
  "Vibe Coding",
  "Workflow Design",
  "LLM Applications",
  "AI SaaS Products",
  "API Integration",
  "Process Automation",
] as const;

export const heroChips = [
  { label: "AI Agent Developer", position: "left-0 top-10", slow: false },
  { label: "Workflow Automation", position: "right-0 top-24", slow: true },
  { label: "Vibe Coding", position: "bottom-16 left-4", slow: true },
] as const;

export const toolbelt = [
  "n8n",
  "Make",
  "Zapier",
  "OpenAI API",
  "Claude API",
  "Gemini API",
  "LangChain",
  "React",
  "Next.js",
  "TypeScript",
  "Node.js",
  "Python",
  "PostgreSQL",
  "Webhooks",
] as const;
