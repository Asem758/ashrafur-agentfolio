import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { projectCategories, projects } from "@/data/projects";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Ashrafur Rahman | AI Automation Expert" },
      {
        name: "description",
        content:
          "Case studies of AI-powered projects by Ashrafur Rahman: AI agents, workflow automation platforms, AI SaaS applications, and vibe-coded products.",
      },
      { property: "og:title", content: "Projects — Ashrafur Rahman | AI Automation Expert" },
      {
        property: "og:description",
        content:
          "AI agents, workflow automation platforms, and AI-powered applications — built like production products.",
      },
      { property: "og:url", content: "/projects" },
    ],
    links: [{ rel: "canonical", href: "/projects" }],
  }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const [category, setCategory] = useState<(typeof projectCategories)[number]>("All");
  const visible =
    category === "All" ? projects : projects.filter((p) => p.category === category);

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <SectionHeading
        eyebrow="Portfolio"
        title={
          <>
            Projects That <span className="text-primary">Ship &amp; Deliver</span>
          </>
        }
        description="Each project is a complete case study — the business problem, the AI architecture, the automation flow, and the outcome."
      />

      <Reveal delay={0.1} className="mt-10 flex flex-wrap justify-center gap-2">
        {projectCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
            aria-pressed={category === cat}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              category === cat
                ? "border-primary bg-primary text-primary-foreground"
                : "border-border bg-card text-muted-foreground hover:border-primary/50 hover:text-primary",
            )}
          >
            {cat}
          </button>
        ))}
      </Reveal>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, i) => (
          <Reveal key={project.slug} delay={(i % 3) * 0.08} className="h-full">
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
