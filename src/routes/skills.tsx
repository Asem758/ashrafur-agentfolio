import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Telescope } from "lucide-react";
import { currentlyExploring, skillCategories } from "@/data/skills";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";

export const Route = createFileRoute("/skills")({
  head: () => ({
    meta: [
      { title: "Skills — Ashrafur Rahman | AI Automation Expert" },
      {
        name: "description",
        content:
          "Skills of Ashrafur Rahman: AI workflow automation (n8n, Make, Zapier), AI agent development, LLM integration, prompt engineering, and full-stack vibe coding with React, Next.js, and TypeScript.",
      },
      { property: "og:title", content: "Skills — Ashrafur Rahman | AI Automation Expert" },
      {
        property: "og:description",
        content:
          "AI automation, AI agent development, LLM integration, and AI-assisted full-stack development.",
      },
      { property: "og:url", content: "/skills" },
    ],
    links: [{ rel: "canonical", href: "/skills" }],
  }),
  component: SkillsPage,
});

function SkillsPage() {
  return (
    <>
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
        <SectionHeading
          eyebrow="Capabilities"
          title={
            <>
              Skills Built Around <span className="text-primary">Real Outcomes</span>
            </>
          }
          description="No inflated percentages — just the tools and disciplines I use to ship working AI systems, organized by what they help a business do."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillCategories.map((category, i) => (
            <Reveal key={category.title} delay={(i % 3) * 0.08} className="h-full">
              <div className="group flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:glow-card">
                <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <category.icon className="size-6" />
                </span>
                <h2 className="font-display text-xl font-semibold text-foreground">
                  {category.title}
                </h2>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {category.description}
                </p>
                <div className="mt-auto flex flex-wrap gap-2 pt-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground transition-colors hover:border-primary/50 hover:text-primary"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}

          <Reveal delay={0.16} className="h-full">
            <div className="flex h-full flex-col gap-4 rounded-2xl border border-primary/30 bg-primary/5 p-7">
              <span className="grid size-12 place-items-center rounded-xl bg-primary/15 text-primary">
                <Telescope className="size-6" />
              </span>
              <h2 className="font-display text-xl font-semibold text-foreground">
                Currently Exploring
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                The frontier moves fast. These are the areas I'm actively going
                deeper on right now:
              </p>
              <ul className="mt-auto flex flex-col gap-2.5 pt-2">
                {currentlyExploring.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium text-foreground"
                  >
                    <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <Reveal>
          <div className="flex flex-col items-center gap-5 rounded-3xl border border-border bg-card px-6 py-14 text-center sm:px-12">
            <h2 className="max-w-xl text-2xl font-bold text-foreground sm:text-3xl">
              Want to see these skills{" "}
              <span className="text-primary">applied to a real problem?</span>
            </h2>
            <p className="max-w-lg text-base text-muted-foreground">
              Browse the case studies, or bring me a workflow that's eating your
              team's time.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110"
              >
                View Projects
                <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/60 hover:text-primary"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
