import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, Clock, Tag } from "lucide-react";
import { getPost, relatedPosts } from "@/data/posts";
import { PostCard } from "@/components/post-card";
import { Reveal } from "@/components/reveal";

export const Route = createFileRoute("/blog/$slug")({
  loader: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) throw notFound();
    return { post };
  },
  head: ({ params }) => {
    const post = getPost(params.slug);
    if (!post) {
      return {
        meta: [{ title: "Article not found — Ashrafur Rahman" }, { name: "robots", content: "noindex" }],
      };
    }
    return {
      meta: [
        { title: `${post.title} — Ashrafur Rahman` },
        { name: "description", content: post.excerpt },
        { property: "og:title", content: `${post.title} — Ashrafur Rahman` },
        { property: "og:description", content: post.excerpt },
        { property: "og:type", content: "article" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: BlogPostPage,
});

function BlogPostPage() {
  const { post } = Route.useLoaderData();
  const related = relatedPosts(post);
  const published = new Date(`${post.date}T00:00:00`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-20">
      <Link
        to="/blog"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="size-4" />
        Back to blog
      </Link>

      <Reveal className="mt-6 flex flex-col gap-4">
        <span className="w-fit rounded-full bg-primary/10 px-3 py-1 font-mono text-xs font-medium text-primary">
          {post.category}
        </span>
        <h1 className="font-display text-3xl leading-tight font-bold text-foreground sm:text-4xl">
          {post.title}
        </h1>
        <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
          <time dateTime={post.date}>{published}</time>
          <span aria-hidden="true">•</span>
          <span className="inline-flex items-center gap-1.5">
            <Clock className="size-4" />
            {post.readingTime}
          </span>
        </div>
      </Reveal>

      <Reveal delay={0.05} className="mt-8">
        <img
          src={post.image}
          alt={post.imageAlt}
          width={1280}
          height={720}
          className="aspect-video w-full rounded-2xl border border-border object-cover"
        />
      </Reveal>

      <div className="mt-10 flex flex-col gap-8">
        <p className="text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>
        {post.content.map((section) => (
          <Reveal key={section.heading} className="flex flex-col gap-3">
            <h2 className="font-display text-xl font-semibold text-foreground">
              {section.heading}
            </h2>
            {section.paragraphs.map((p) => (
              <p key={p.slice(0, 40)} className="leading-relaxed text-muted-foreground">
                {p}
              </p>
            ))}
          </Reveal>
        ))}
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-2 border-t border-border pt-8">
        <Tag className="size-4 text-primary" />
        {post.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border bg-card px-3 py-1 text-xs text-muted-foreground"
          >
            {tag}
          </span>
        ))}
      </div>

      {related.length > 0 ? (
        <section className="mt-16">
          <h2 className="font-display text-2xl font-bold text-foreground">Related articles</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            {related.slice(0, 2).map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      ) : null}
    </article>
  );
}
