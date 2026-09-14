import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { site } from "@/data/site";
import { Reveal } from "@/components/reveal";
import { SectionHeading } from "@/components/section-heading";
import { SocialLinks } from "@/components/social-links";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Ashrafur Rahman | AI Automation Expert" },
      {
        name: "description",
        content:
          "Get in touch with Ashrafur Rahman to discuss AI automation, AI agents, or building an AI-powered web application.",
      },
      { property: "og:title", content: "Contact — Ashrafur Rahman | AI Automation Expert" },
      {
        property: "og:description",
        content: "Let's talk about automating your workflows or building your next AI product.",
      },
      { property: "og:type", content: "website" },
    ],
  }),
  component: ContactPage,
});

const fieldClass =
  "w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:border-primary";

function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });

  const set = (key: keyof typeof form) => (e: { target: { value: string } }) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      toast.error("Please fill in your name, email, and message.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      toast.error("Please enter a valid email address.");
      return;
    }
    const subject = encodeURIComponent(form.subject || `New message from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    toast.success("Opening your email app to send the message.");
  };

  const details = [
    { icon: Mail, label: "Email", value: site.email, href: `mailto:${site.email}` },
    { icon: Phone, label: "Phone", value: site.phoneDisplay, href: `tel:${site.phone}` },
    { icon: MapPin, label: "Location", value: site.address.join(", "), href: undefined },
  ];

  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-24">
      <SectionHeading
        eyebrow="Contact"
        title={
          <>
            Let&apos;s build something <span className="text-primary">smarter</span>
          </>
        }
        description="Tell me about the workflow you want automated or the AI product you have in mind."
      />

      <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="flex flex-col gap-4">
          {details.map((d) => {
            const inner = (
              <div className="flex items-start gap-4 rounded-2xl border border-border bg-card p-6 transition-colors hover:border-primary/50">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                  <d.icon className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono text-xs tracking-widest text-primary uppercase">
                    {d.label}
                  </p>
                  <p className="mt-1 break-words text-sm text-foreground">{d.value}</p>
                </div>
              </div>
            );
            return d.href ? (
              <a key={d.label} href={d.href} className="block">
                {inner}
              </a>
            ) : (
              <div key={d.label}>{inner}</div>
            );
          })}
          <div className="rounded-2xl border border-border bg-card p-6">
            <p className="font-mono text-xs tracking-widest text-primary uppercase">Follow</p>
            <SocialLinks className="mt-3" />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form
            onSubmit={onSubmit}
            className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-2">
                <label htmlFor="name" className="text-sm font-medium text-foreground">
                  Name
                </label>
                <input
                  id="name"
                  value={form.name}
                  onChange={set("name")}
                  placeholder="Your name"
                  className={fieldClass}
                />
              </div>
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="text-sm font-medium text-foreground">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={set("email")}
                  placeholder="you@example.com"
                  className={fieldClass}
                />
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="subject" className="text-sm font-medium text-foreground">
                Subject
              </label>
              <input
                id="subject"
                value={form.subject}
                onChange={set("subject")}
                placeholder="What's this about?"
                className={fieldClass}
              />
            </div>
            <div className="flex flex-col gap-2">
              <label htmlFor="message" className="text-sm font-medium text-foreground">
                Message
              </label>
              <textarea
                id="message"
                rows={6}
                value={form.message}
                onChange={set("message")}
                placeholder="Describe your project or the process you'd like to automate..."
                className={`${fieldClass} resize-y`}
              />
            </div>
            <button
              type="submit"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-all hover:brightness-110"
            >
              Send Message
              <Send className="size-4" />
            </button>
            <p className="text-xs text-muted-foreground">
              This opens your email app with the message pre-filled — no data is stored.
            </p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
