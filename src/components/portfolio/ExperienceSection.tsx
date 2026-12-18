import React from "react";
import { TracingBeam } from "../ui/tracing-beam";
import { EXPERIENCE_ITEMS } from "../../data/portfolio";

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="border-b border-zinc-800/70 bg-[#09090b] py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
            Experience Overview
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Hands-on areas where I have built, deployed, and debugged systems over the past three years.
          </p>
        </div>

        <TracingBeam className="mt-12">
          <div className="space-y-8">
            {EXPERIENCE_ITEMS.map((item) => (
              <article
                key={item.id}
                className="rounded-xl border border-zinc-800/80 bg-[#101013] p-6 transition-colors hover:border-zinc-700"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-zinc-100">
                    {item.index}. {item.title}
                  </h3>
                  <span className="font-mono text-xs text-emerald-400">
                    {item.area}
                  </span>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {item.description}
                </p>

                <p className="mt-4 border-t border-zinc-800/70 pt-3 font-mono text-xs text-zinc-500">
                  {item.practices.join(" · ")}
                </p>
              </article>
            ))}
          </div>
        </TracingBeam>
      </div>
    </section>
  );
};
