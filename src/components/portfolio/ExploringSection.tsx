import React from "react";
import { StickyScroll, type StickyScrollContentItem } from "../ui/sticky-scroll-reveal";
import { EXPLORING_ITEMS } from "../../data/portfolio";

export const ExploringSection: React.FC = () => {
  const stickyItems: StickyScrollContentItem[] = EXPLORING_ITEMS.map((item) => ({
    id: item.id,
    title: item.title,
    subtitle: item.subtitle,
    description: item.description,
    content: (
      <div className="p-6 font-mono text-xs sm:text-sm">
        <div className="flex items-center justify-between border-b border-zinc-800 pb-3 text-zinc-500">
          <span className="text-emerald-400">{item.terminalLabel}</span>
          <span>notes</span>
        </div>
        <div className="mt-5 space-y-2.5 text-zinc-300">
          {item.terminalLines.map((line) => (
            <p key={line} className="leading-relaxed">
              {line}
            </p>
          ))}
        </div>
        <div className="mt-6 border-t border-zinc-800/80 pt-4 text-xs text-zinc-500">
          Topic: {item.title} · {item.subtitle}
        </div>
      </div>
    ),
  }));

  return (
    <section id="exploring" className="border-b border-zinc-800/70 bg-[#09090b] py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
            Currently Exploring
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Ongoing areas of study and experimentation across networking, infrastructure, and software design.
          </p>
        </div>

        <div className="mt-12">
          <StickyScroll content={stickyItems} />
        </div>
      </div>
    </section>
  );
};

export default ExploringSection;
