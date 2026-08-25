import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Bot,
  Code2,
  Compass,
  Crosshair,
  Radar,
  Rocket,
  Workflow,
} from "lucide-react";
import photoAsset from "@/assets/ashrafur-rahman.png.asset.json";
import { site } from "@/data/site";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SocialLinks } from "@/components/social-links";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Ashrafur Rahman | AI Automation Expert" },
      {
        name: "description",
        content:
          "About Ashrafur Rahman — AI Automation Expert & Vibe Coding Developer from Dhaka, Bangladesh. Specializing in AI agents, workflow automation, and AI-powered application development.",
      },
      { property: "og:title", content: "About — Ashrafur Rahman | AI Automation Expert" },
      {
        property: "og:description",
        content:
          "AI Automation Expert & Vibe Coding Developer specializing in AI agents, workflow automation, and AI-powered applications.",
      },
      { property: "og:url", content: "/about" },
    ],
    links: [{ rel: "canonical", href: "/about" }],
  }),
  component: AboutPage,
});

const pillars = [
  {
    icon: Workflow,
    title: "AI Automation",
    intro:
      "I design automated workflows that connect the tools a business already uses and quietly remove the manual work between them.",
    points: [
      "Automated workflow design from process audit to production",
      "AI integration into existing business processes",
      "AI-powered productivity systems for teams and operators",
      "API and third-party tool integration across the stack",
      "Repetitive operations automated end-to-end with observability",
    ],
  },
  {
    icon: Bot,
    title: "AI Agents",
    intro:
      "I build agents that don't just chat — they reason, call tools, and complete multi-step work with guardrails you can trust.",
    points: [
      "Agent architecture designed around real business tasks",
      "Tool calling and function integration for real-world actions",
      "Prompt engineering grounded in evaluation, not guesswork",
      "LLM integration across OpenAI, Claude, and Gemini APIs",
      "Multi-step agent workflows with escalation and human handoff",
    ],
  },
  {
    icon: Code2,
    title: "Vibe Coding",
    intro:
      "I use AI-assisted development to ship real products at a pace traditional workflows can't match — without skipping engineering discipline.",
    points: [
      "AI-assisted full-stack development from spec to shipped product",
      "Rapid prototyping that turns ideas into testable software in days",
      "Prompt-driven development with structured, reviewable output",
      "Iterative builds with continuous human review and testing",
      "AI-powered debugging, refactoring, and optimization",
    ],
  },
] as const;

const process = [
  {
    icon: Radar,
    step: "01",
    title: "Discover",
    text: "We map your workflows and find the repetitive, rule-shaped work where automation pays back fastest.",
  },
  {
    icon: Crosshair,
    step: "02",
    title: "Design",
    text: "I design the system — triggers, AI steps, integrations, guardrails — and validate it against real cases before building.",
  },
  {
    icon: Workflow,
    step: "03",
    title: "Automate",
    text: "The system goes live with logging, retries, and human-in-the-loop gates wherever actions are irreversible.",
  },
  {
    icon: Rocket,
    step: "04",
    title: "Ship & Iterate",
    text: "We measure runs, failures, and time saved — then widen autonomy and scope based on evidence, not enthusiasm.",
  },
] as const;

function AboutPage() {
  return (
    <>
      {/* Intro */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pt-16 pb-20 sm:px-6 lg:grid-cols-2 lg:pt-24">
          <div className="flex flex-col items-start gap-6">
            <Reveal>
              <span className="font-mono text-sm font-medium tracking-widest text-primary">
                [ About Me ]
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="text-4xl leading-[1.1] font-bold text-foreground sm:text-5xl">
                I turn repetitive work into{" "}
                <span className="text-primary">intelligent systems</span>
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">
                I'm {site.name}, an AI Automation Expert and Vibe Coding Developer
                based in {site.location}. My work sits at the intersection of AI
                agents, workflow automation, and modern software development — and
                it's judged by one standard: does it save real time and solve a real
                business problem?
              </p>
            </Reveal>
            <Reveal delay={0.24}>
              <p className="max-w-lg text-base leading-relaxed text-muted-foreground">
                Long term, I'm building toward data analytics and intelligent
                software systems — because the best automation is the kind that
                learns from the data it moves.
              </p>
            </Reveal>
            <Reveal delay={0.3} className="flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110"
              >
                Work With Me
                <ArrowRight className="size-4" />
              </Link>
              <SocialLinks />
            </Reveal>
          </div>
          <Reveal delay={0.15} className="relative mx-auto w-full max-w-md">
            <div
              className="absolute inset-8 rounded-full bg-primary/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative aspect-square overflow-hidden rounded-full border-2 border-primary/40 bg-gradient-to-br from-primary/25 via-card to-card glow-primary">
              <img
                src={photoAsset.url}
                alt="Portrait of Ashrafur Rahman"
                width={640}
                height={640}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pillars */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
          <SectionHeading
            eyebrow="What I Do"
            title={
              <>
                Three Disciplines, <span className="text-primary">One Outcome</span>
              </>
            }
            description="Every engagement draws on these three pillars — the common thread is business value, not technology for its own sake."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 0.1} className="h-full">
                <div className="flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-7">
                  <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">
                    <pillar.icon className="size-6" />
                  </span>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {pillar.intro}
                  </p>
                  <ul className="mt-1 flex flex-col gap-2.5">
                    {pillar.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-muted-foreground"
                      >
                        <span
                          className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary"
                          aria-hidden="true"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <SectionHeading
          eyebrow="How I Work"
          title={
            <>
              From Manual Process to{" "}
              <span className="text-primary">Running System</span>
            </>
          }
          description="A deliberate four-step approach that treats automation as a product, not a script."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {process.map((item, i) => (
            <Reveal key={item.step} delay={i * 0.1} className="h-full">
              <div className="relative flex h-full flex-col gap-3 rounded-2xl border border-border bg-card p-6">
                <span className="font-mono text-sm font-semibold text-primary">
                  {item.step}
                </span>
                <span className="grid size-11 place-items-center rounded-xl bg-primary/10 text-primary">
                  <item.icon className="size-5" />
                </span>
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Direction */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <Reveal>
          <div className="flex flex-col items-start gap-5 rounded-3xl border border-border bg-card p-8 sm:p-12 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex max-w-2xl flex-col gap-3">
              <span className="flex items-center gap-2 font-mono text-xs font-medium tracking-widest text-primary uppercase">
                <Compass className="size-4" />
                [ Long-Term Direction ]
              </span>
              <h2 className="text-2xl font-bold text-foreground sm:text-3xl">
                Building toward data analytics &amp; intelligent software systems
              </h2>
              <p className="text-base leading-relaxed text-muted-foreground">
                Automation today, intelligence tomorrow. Every system I build moves
                data — and the future of my work is turning that data into insight:
                analytics pipelines, intelligent decision systems, and AI products
                that get smarter with use.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110"
            >
              See My Work
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
