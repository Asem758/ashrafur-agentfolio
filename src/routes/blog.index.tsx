import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { postCategories, posts } from "@/data/posts";
import { PostCard } from "@/components/post-card";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog — Ashrafur Rahman | AI & Automation Insights" },
      {
        name: "description",
        content:
          "Articles on AI automation, AI agents, vibe coding, and modern software development by Ashrafur Rahman.",
      },
      { property: "og:title", content: "Blog — Ashrafur Rahman | AI & Automation Insights" },
      {
        property: "og:description",
        content: "Practical writing on AI agents, automation strategy, and modern development.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: BlogPage,
});

function BlogPage() {
  const [category, setCategory] = useState<string>("All");
  const visible = category === "All" ? posts : posts.filter((p) => p.category === category);

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <SectionHeading
        eyebrow="Technical Blog"
        title={
          <>
            Notes on <span className="text-primary">AI &amp; Automation</span>
          </>
        }
        description="Sharing what I learn while building intelligent systems and automated workflows."
      />

      <Reveal delay={0.1} className="mt-10 flex flex-wrap justify-center gap-2">
        {postCategories.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCategory(cat)}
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

      <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((post, i) => (
          <Reveal key={post.slug} delay={(i % 3) * 0.08} className="h-full">
            <PostCard post={post} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
