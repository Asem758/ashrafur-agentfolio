import { cn } from "@/lib/utils";
import { Reveal } from "@/components/reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: React.ReactNode;
  description?: string | undefined;
  align?: "left" | "center";
  className?: string | undefined;
};

/** Consistent section header: mono bracket eyebrow + display title. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-3",
        align === "center" ? "items-center text-center" : "items-start text-left",
        className,
      )}
    >
      <span className="font-mono text-xs font-medium tracking-widest text-primary uppercase">
        [ {eyebrow} ]
      </span>
      <h2 className="max-w-2xl text-3xl font-bold text-foreground sm:text-4xl">{title}</h2>
      {description ? (
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
