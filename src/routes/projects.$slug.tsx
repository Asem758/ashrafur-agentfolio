import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Github,
  Lightbulb,
  ListChecks,
  Sparkles,
  TriangleAlert,
  User,
  Wrench,
} from "lucide-react";
import { getProject, projects } from "@/data/projects";
import { Reveal } from "@/components/reveal";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) {
      return { meta: [{ title: "Project not found — Ashrafur Rahman" }] };
    }
    return {
      meta: [
        { title: `${project.title} — Ashrafur Rahman` },
        { name: "description", content: project.summary },
        { property: "og:title", content: `${project.title} — Ashrafur Rahman` },
        { property: "og:description", content: project.summary },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/projects/${params.slug}` },
      ],
      links: [{ rel: "canonical", href: `/projects/${params.slug}` }],
    };
  },
  component: ProjectDetailPage,
});

function DetailSection({
  icon: Icon,
  title,
  children,
}: {
  icon: typeof Sparkles;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal>
      <section className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-7">
        <h2 className="flex items-center gap-3 font-display text-xl font-semibold text-foreground">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
            <Icon className="size-5" />
          </span>
          {title}
        </h2>
        {children}
      </section>
    </Reveal>
  );
}

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-col gap-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5 text-sm leading-relaxed text-muted-foreground">
          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function ProjectDetailPage() {
  const { project } = Route.useLoaderData();
  const index = projects.findIndex((p) => p.slug === project.slug);
  const prev = index > 0 ? projects[index - 1] : undefined;
  const next = index < projects.length - 1 ? projects[index + 1] : undefined;

  return (
    <article className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:py-20">
      <Reveal>
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          <ArrowLeft className="size-4" />
          All Projects
        </Link>
      </Reveal>

      <Reveal delay={0.05} className="mt-6 flex flex-col gap-4">
        <span className="w-fit rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 font-mono text-xs font-medium text-primary">
          {project.category}
        </span>
        <h1 className="text-3xl font-bold text-foreground sm:text-5xl">{project.title}</h1>
        <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
          {project.summary}
        </p>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-2">
            <User className="size-4 text-primary" />
            {project.role}
          </span>
          <span className="inline-flex items-center gap-2">
            <Calendar className="size-4 text-primary" />
            {project.timeline}
          </span>
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-medium text-primary transition-colors hover:brightness-110"
          >
            <Github className="size-4" />
            GitHub
            <ExternalLink className="size-3.5" />
          </a>
        </div>
      </Reveal>

      <Reveal delay={0.1} className="mt-10">
        <img
          src={project.image}
          alt={project.imageAlt}
          width={1280}
          height={800}
          className="aspect-[8/5] w-full rounded-3xl border border-border object-cover glow-card"
        />
      </Reveal>

      <div className="mt-10 grid gap-6">
        <DetailSection icon={Sparkles} title="Overview">
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            {project.overview}
          </p>
        </DetailSection>

        <div className="grid gap-6 lg:grid-cols-2">
          <DetailSection icon={TriangleAlert} title="The Problem">
            <p className="text-sm leading-relaxed text-muted-foreground">{project.problem}</p>
          </DetailSection>
          <DetailSection icon={Lightbulb} title="The Solution">
            <p className="text-sm leading-relaxed text-muted-foreground">{project.solution}</p>
          </DetailSection>
        </div>

        <DetailSection icon={ListChecks} title="Key Features">
          <div className="grid gap-2.5 sm:grid-cols-2">
            {project.features.map((feature) => (
              <div
                key={feature}
                className="flex items-start gap-2.5 rounded-xl border border-border bg-background p-3.5 text-sm text-muted-foreground"
              >
                <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" />
                {feature}
              </div>
            ))}
          </div>
        </DetailSection>

        <DetailSection icon={ArrowRight} title="Automation Flow">
          <ol className="flex flex-col gap-3">
            {project.flow.map((step, i) => (
              <li key={step} className="flex items-start gap-4">
                <span className="grid size-8 shrink-0 place-items-center rounded-full border border-primary/40 bg-primary/10 font-mono text-xs font-semibold text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="pt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {step}
                </span>
              </li>
            ))}
          </ol>
        </DetailSection>

        <div className="grid gap-6 lg:grid-cols-2">
          <DetailSection icon={Wrench} title="Tools & Stack">
            <div className="flex flex-wrap gap-2">
              {project.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-full border border-border bg-secondary px-3 py-1.5 text-xs font-medium text-secondary-foreground"
                >
                  {tool}
                </span>
              ))}
            </div>
          </DetailSection>
          <DetailSection icon={Sparkles} title="AI Components">
            <BulletList items={project.aiComponents} />
          </DetailSection>
        </div>

        <DetailSection icon={CheckCircle2} title="Results & Outcomes">
          <BulletList items={project.outcomes} />
        </DetailSection>

        <div className="grid gap-6 lg:grid-cols-2">
          <DetailSection icon={TriangleAlert} title="Challenges">
            <BulletList items={project.challenges} />
          </DetailSection>
          <DetailSection icon={Lightbulb} title="Lessons Learned">
            <BulletList items={project.lessons} />
          </DetailSection>
        </div>

        <DetailSection icon={ArrowRight} title="Future Improvements">
          <BulletList items={project.future} />
        </DetailSection>
      </div>

      {/* Prev / Next */}
      <nav
        aria-label="More projects"
        className="mt-12 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
      >
        {prev ? (
          <Link
            to="/projects/$slug"
            params={{ slug: prev.slug }}
            className="group flex flex-col gap-1 rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/50"
          >
            <span className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <ArrowLeft className="size-3.5" />
              Previous Project
            </span>
            <span className="font-display text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
              {prev.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            to="/projects/$slug"
            params={{ slug: next.slug }}
            className="group flex flex-col gap-1 rounded-2xl border border-border bg-card p-5 text-right transition-colors hover:border-primary/50"
          >
            <span className="flex items-center justify-end gap-2 font-mono text-xs text-muted-foreground">
              Next Project
              <ArrowRight className="size-3.5" />
            </span>
            <span className="font-display text-lg font-semibold text-foreground transition-colors group-hover:text-primary">
              {next.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
