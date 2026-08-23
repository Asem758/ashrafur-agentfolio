import { Asterisk } from "lucide-react";
import { marqueeItems } from "@/data/site";

/** Infinite scrolling brand band, doubled list for a seamless loop. */
export function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div className="relative overflow-hidden border-y border-primary/20 bg-primary py-4">
      <div className="flex w-max animate-marquee items-center gap-8 pr-8">
        {items.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="flex items-center gap-8 font-display text-lg font-semibold whitespace-nowrap text-primary-foreground"
          >
            {item}
            <Asterisk className="size-5" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
