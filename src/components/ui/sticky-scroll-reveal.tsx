import React, { useRef, useState } from "react";
import { useMotionValueEvent, useScroll } from "motion/react";
import { cn } from "../../lib/utils";

export interface StickyScrollContentItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  content: React.ReactNode;
}

export const StickyScroll: React.FC<{
  content: StickyScrollContentItem[];
  contentClassName?: string;
}> = ({ content, contentClassName }) => {
  const [activeCard, setActiveCard] = useState(0);
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  const cardLength = content.length;

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (cardLength <= 1) return;
    const clamped = Math.max(0, Math.min(0.999, latest));
    const nextIndex = Math.min(cardLength - 1, Math.floor(clamped * cardLength));
    setActiveCard(nextIndex);
  });

  return (
    <div
      ref={ref}
      className="relative grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start"
    >
      <div className="lg:col-span-6 space-y-6">
        {content.map((item, index) => {
          const isActive = activeCard === index;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveCard(index)}
              aria-pressed={isActive}
              className={cn(
                "w-full text-left rounded-xl border p-6 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500",
                isActive
                  ? "border-emerald-500/50 bg-[#121318]"
                  : "border-zinc-800/80 bg-[#0d0d10] hover:border-zinc-700"
              )}
            >
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-lg font-semibold tracking-tight text-zinc-100">
                  {item.title}
                </h3>
                <span className="font-mono text-xs text-zinc-500 tabular-nums shrink-0">
                  0{index + 1}
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-emerald-400/90">
                {item.subtitle}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {item.description}
              </p>
            </button>
          );
        })}
      </div>

      <div className="lg:col-span-6 lg:sticky lg:top-28">
        <div
          className={cn(
            "overflow-hidden rounded-xl border border-zinc-800 bg-[#0d0d10]",
            contentClassName
          )}
        >
          {content[activeCard]?.content ?? null}
        </div>
      </div>
    </div>
  );
};
