import { socials } from "@/data/site";
import { cn } from "@/lib/utils";

export function SocialLinks({ className }: { className?: string | undefined }) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      {socials.map((social) => (
        <a
          key={social.label}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${social.label} profile`}
          className="grid size-10 place-items-center rounded-full border border-border bg-card text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/60 hover:text-primary"
        >
          <social.icon className="size-4" />
        </a>
      ))}
    </div>
  );
}
