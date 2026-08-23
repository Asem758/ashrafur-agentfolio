import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  Code2,
  Sparkles,
  Workflow,
} from "lucide-react";
import photoAsset from "@/assets/ashrafur-rahman.png.asset.json";
import { heroChips, site, stats, toolbelt } from "@/data/site";
import { featuredProjects } from "@/data/projects";
import { posts } from "@/data/posts";
import { Marquee } from "@/components/marquee";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SocialLinks } from "@/components/social-links";
import { StatCounter } from "@/components/stat-counter";
import { ProjectCard } from "@/components/project-card";
import { PostCard } from "@/components/post-card";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Road No. 31, Rupnagar R/A",
    addressLocality: "Dhaka",
    postalCode: "1216",
    addressCountry: "BD",
  },
  sameAs: [
    "https://www.linkedin.com/in/ashrafur-rahman-asem/",
    "https://github.com/Asem758",
    "https://www.facebook.com/ashrafur.asem",
  ],
  knowsAbout: [
    "AI Automation",
    "AI Agents",
    "Vibe Coding",
    "LLM Applications",
    "Workflow Automation",
  ],
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ashrafur Rahman | AI Automation & Vibe Coding Developer" },
      {
        name: "description",
        content:
          "Ashrafur Rahman is an AI Automation Expert and Vibe Coding Developer in Dhaka, Bangladesh — building AI agents, workflow automations, and AI-powered web applications that solve real business problems.",
      },
      { property: "og:title", content: "Ashrafur Rahman | AI Automation & Vibe Coding Developer" },
      {
        property: "og:description",
        content:
          "AI Automation Expert & Vibe Coding Developer building AI agents, workflow automations, and AI-powered web applications.",
      },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personJsonLd) }],
  }),
  component: HomePage,
});

const services = [
  {
    icon: Workflow,
    title: "AI Automation",
    description:
      "End-to-end workflow automation that connects your tools and removes repetitive work — from lead intake to reporting.",
    points: ["Workflow design", "n8n / Make / Zapier", "API & webhook integration"],
  },
  {
    icon: Bot,
    title: "AI Agent Development",
    description:
      "Custom AI agents that reason, call tools, and execute multi-step tasks — support agents, copilots, and operations assistants.",
    points: ["Agent architecture", "Tool calling & RAG", "Guardrails & evaluation"],
  },
  {
    icon: Code2,
    title: "Vibe Coding & AI Apps",
    description:
      "AI-assisted full-stack development that takes products from idea to shipped application at a pace traditional teams can't match.",
    points: ["AI-powered web apps", "Rapid prototyping", "LLM API integration"],
  },
] as const;

function HomePage() {
  const latestPosts = posts.slice(0, 3);

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid" aria-hidden="true" />
        <div
          className="absolute -top-32 right-0 size-[480px] rounded-full bg-primary/10 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 pt-16 pb-20 sm:px-6 lg:grid-cols-2 lg:pt-24 lg:pb-28">
          <div className="flex flex-col items-start gap-6">
            <motion.span
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-mono text-sm font-medium tracking-widest text-primary"
            >
              [ Hello There! ]
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-4xl leading-[1.1] font-bold text-foreground sm:text-5xl lg:text-6xl"
            >
              I'm {site.name},
              <br />
              <span className="text-primary">AI Automation Expert</span>
              <br />
              &amp; Vibe Coding Developer
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16 }}
              className="max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              I build practical AI-powered solutions — intelligent agents, workflow
              automations, and modern web applications — that eliminate repetitive
              work, boost productivity, and solve real business problems.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24 }}
              className="flex flex-wrap items-center gap-3"
            >
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110"
              >
                View My Projects
                <ArrowRight className="size-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-primary/60 hover:text-primary"
              >
                Let's Work Together
                <ArrowUpRight className="size-4" />
              </Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.55, delay: 0.34 }}
            >
              <SocialLinks />
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.15 }}
            className="relative mx-auto w-full max-w-md"
          >
            <div
              className="absolute inset-8 rounded-full bg-primary/25 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative aspect-square overflow-hidden rounded-full border-2 border-primary/40 bg-gradient-to-br from-primary/30 via-card to-card glow-primary">
              <img
                src={photoAsset.url}
                alt="Portrait of Ashrafur Rahman"
                width={640}
                height={640}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </div>
            {heroChips.map((chip) => (
              <span
                key={chip.label}
                className={`absolute ${chip.position} ${
                  chip.slow ? "animate-float-slow" : "animate-float"
                } rounded-full border border-primary/40 bg-card/90 px-4 py-2 font-mono text-xs font-medium text-primary shadow-lg backdrop-blur`}
              >
                {chip.label}
              </span>
            ))}
          </motion.div>
        </div>

        <div className="relative border-t border-border bg-card/60">
          <div className="mx-auto grid max-w-6xl grid-cols-2 gap-8 px-4 py-10 sm:px-6 lg:grid-cols-4">
            {stats.map((stat) => (
              <StatCounter
                key={stat.label}
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
              />
            ))}
          </div>
        </div>
      </section>

      <Marquee />

      {/* ── Services ─────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <SectionHeading
          eyebrow="My Specialization"
          title={
            <>
              Services <span className="text-primary">I Provide</span>
            </>
          }
          description="Three focused disciplines, one goal: practical AI systems that deliver measurable business value."
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={i * 0.1} className="h-full">
              <div className="group flex h-full flex-col gap-4 rounded-2xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-primary/50 hover:glow-card">
                <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                  <service.icon className="size-6" />
                </span>
                <h3 className="font-display text-xl font-semibold text-foreground">
                  {service.title}
                </h3>
                <p className="flex-1 text-sm leading-relaxed text-muted-foreground">
                  {service.description}
                </p>
                <ul className="flex flex-col gap-2">
                  {service.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-center gap-2 text-sm text-muted-foreground"
                    >
                      <Sparkles className="size-3.5 shrink-0 text-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
                <Link
                  to="/about"
                  className="mt-1 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-primary"
                >
                  Learn more
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── Featured projects ────────────────────────────── */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              align="left"
              eyebrow="Selected Work"
              title={
                <>
                  Featured <span className="text-primary">Projects</span>
                </>
              }
              description="Real AI systems and automation platforms — each built like a production product, not a tutorial."
            />
            <Reveal>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/60 hover:text-primary"
              >
                View All Projects
                <ArrowRight className="size-4" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, i) => (
              <Reveal key={project.slug} delay={i * 0.1} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── About preview ────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal className="relative mx-auto w-full max-w-sm">
            <div
              className="absolute inset-6 rounded-full bg-primary/20 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative aspect-square overflow-hidden rounded-full border-2 border-primary/40 bg-gradient-to-br from-primary/25 via-card to-card">
              <img
                src={photoAsset.url}
                alt="Ashrafur Rahman"
                width={480}
                height={480}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <div className="flex flex-col items-start gap-5">
            <SectionHeading
              align="left"
              eyebrow="About Me"
              title={
                <>
                  Who is <span className="text-primary">Ashrafur Rahman?</span>
                </>
              }
            />
            <Reveal delay={0.1}>
              <p className="text-base leading-relaxed text-muted-foreground">
                I'm an AI Automation Expert and Vibe Coding Developer based in Dhaka,
                Bangladesh. I help businesses replace repetitive manual work with
                intelligent systems — AI agents that handle support, workflows that
                run themselves, and AI-powered applications shipped at startup speed.
              </p>
            </Reveal>
            <Reveal delay={0.18} className="flex flex-wrap gap-2">
              {["AI Agents", "Workflow Automation", "LLM Apps", "Vibe Coding", "API Integration"].map(
                (chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-primary/30 bg-primary/10 px-3.5 py-1.5 text-xs font-medium text-primary"
                  >
                    {chip}
                  </span>
                ),
              )}
            </Reveal>
            <Reveal delay={0.26}>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110"
              >
                More About Me
                <ArrowRight className="size-4" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Toolbelt ─────────────────────────────────────── */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <SectionHeading
            eyebrow="My Favorite Tools"
            title={
              <>
                The Stack Behind <span className="text-primary">My Systems</span>
              </>
            }
          />
          <Reveal delay={0.1} className="mt-10 flex flex-wrap justify-center gap-3">
            {toolbelt.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-border bg-card px-4 py-2 font-mono text-sm text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
              >
                {tool}
              </span>
            ))}
          </Reveal>
        </div>
      </section>

      {/* ── Blog preview ─────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            align="left"
            eyebrow="From the Blog"
            title={
              <>
                Notes on <span className="text-primary">AI &amp; Automation</span>
              </>
            }
            description="Practical writing on AI agents, automation strategy, and modern AI-assisted development."
          />
          <Reveal>
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-primary/60 hover:text-primary"
            >
              All Articles
              <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((post, i) => (
            <Reveal key={post.slug} delay={i * 0.1} className="h-full">
              <PostCard post={post} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────── */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-primary/30 bg-card px-6 py-16 text-center sm:px-12">
            <div className="absolute inset-0 bg-grid" aria-hidden="true" />
            <div
              className="absolute -top-24 left-1/2 size-72 -translate-x-1/2 rounded-full bg-primary/15 blur-3xl"
              aria-hidden="true"
            />
            <div className="relative flex flex-col items-center gap-5">
              <h2 className="max-w-2xl text-3xl font-bold text-foreground sm:text-4xl">
                Have a process that should be{" "}
                <span className="text-primary">automated?</span>
              </h2>
              <p className="max-w-xl text-base text-muted-foreground">
                Tell me about the repetitive work slowing your business down — I'll
                show you what an AI-powered version looks like.
              </p>
              <Link
                to="/contact"
                className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110"
              >
                Let's Work Together
                <ArrowUpRight className="size-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
