import { Link } from "@tanstack/react-router";
import { ArrowUp, Mail, MapPin, Phone } from "lucide-react";
import { navLinks, site } from "@/data/site";
import { SocialLinks } from "@/components/social-links";

const exploreLinks = navLinks.filter((l) => l.to !== "/");

export function SiteFooter() {
  const year = new Date().getFullYear();

  const backToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-4">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="grid size-9 place-items-center rounded-xl bg-primary font-display text-lg font-bold text-primary-foreground">
                A
              </span>
              <span className="font-display text-lg font-semibold tracking-tight text-foreground">
                {site.brand}
                <span className="text-primary">.</span>
              </span>
            </Link>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
              {site.tagline}
            </p>
            <SocialLinks />
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-3">
            <h3 className="font-mono text-xs font-semibold tracking-widest text-primary uppercase">
              Explore
            </h3>
            {exploreLinks.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="w-fit text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex flex-col gap-3">
            <h3 className="font-mono text-xs font-semibold tracking-widest text-primary uppercase">
              What I Do
            </h3>
            {["AI Automation", "AI Agent Development", "Vibe Coding", "AI Web Applications"].map(
              (item) => (
                <Link
                  key={item}
                  to="/skills"
                  className="w-fit text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {item}
                </Link>
              ),
            )}
          </div>

          <div className="flex flex-col gap-3">
            <h3 className="font-mono text-xs font-semibold tracking-widest text-primary uppercase">
              Contact
            </h3>
            <a
              href={`mailto:${site.email}`}
              className="flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <Mail className="size-4 shrink-0 text-primary" />
              {site.email}
            </a>
            <a
              href={`tel:${site.phone}`}
              className="flex w-fit items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
            >
              <Phone className="size-4 shrink-0 text-primary" />
              {site.phoneDisplay}
            </a>
            <p className="flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 size-4 shrink-0 text-primary" />
              <span>
                {site.address[0]}
                <br />
                {site.address[1]}
              </span>
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            © {year} {site.name}. All rights reserved.
          </p>
          <button
            type="button"
            onClick={backToTop}
            aria-label="Back to top"
            className="grid size-10 place-items-center rounded-full border border-border bg-background text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary"
          >
            <ArrowUp className="size-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
