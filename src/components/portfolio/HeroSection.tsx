import React, { useState } from "react";
import { ArrowDownRight, Terminal } from "lucide-react";
import { Spotlight } from "../ui/spotlight";
import { PORTFOLIO_PROFILE, TERMINAL_COMMANDS } from "../../data/portfolio";
import { resolveTerminalCommand } from "../../lib/portfolio-logic";

interface HeroSectionProps {
  onExploreWork: () => void;
  onContactClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onExploreWork,
  onContactClick,
}) => {
  const [activeCommandId, setActiveCommandId] = useState<string>(
    TERMINAL_COMMANDS[0].id
  );
  const activeCommand = resolveTerminalCommand(
    TERMINAL_COMMANDS,
    activeCommandId
  );

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-zinc-800/70 bg-[#09090b] bg-grid-subtle"
    >
      <Spotlight
        className="-top-40 left-0 md:left-48 md:-top-24"
        fill="#10b981"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 py-20 md:py-28 lg:py-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-sm font-medium tracking-wide text-emerald-400">
                Backend Engineering · Linux · Systems
              </p>

              <h1
                className="mt-4 font-display font-bold tracking-tight text-zinc-100"
                style={{
                  fontSize: "clamp(2.75rem, 5vw, 4.25rem)",
                  lineHeight: 1.08,
                  textWrap: "balance",
                }}
              >
                {PORTFOLIO_PROFILE.name}
              </h1>

              <p className="mt-3 font-display text-xl font-medium tracking-tight text-zinc-300 sm:text-2xl">
                {PORTFOLIO_PROFILE.tagline}
              </p>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-zinc-400">
                {PORTFOLIO_PROFILE.intro}
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreWork}
                className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-5 py-3 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#09090b]"
              >
                Explore My Work
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onContactClick}
                className="inline-flex items-center justify-center rounded-lg border border-zinc-700 bg-zinc-900/60 px-5 py-3 text-sm font-medium text-zinc-200 transition-colors hover:border-zinc-500 hover:bg-zinc-900 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
              >
                Contact
              </button>
            </div>
          </div>

          <div className="flex flex-col lg:col-span-5">
            <div className="flex flex-col h-full justify-between rounded-xl border border-zinc-800 bg-[#0d0d10] overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-zinc-800/80 bg-[#121216] px-4 py-3">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                  <Terminal className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  <span>anmol@workstation:~</span>
                </div>
                <div className="flex items-center gap-1" role="tablist" aria-label="Terminal commands">
                  {TERMINAL_COMMANDS.map((cmd) => {
                    const selected = cmd.id === activeCommand?.id;
                    return (
                      <button
                        key={cmd.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveCommandId(cmd.id)}
                        className={`rounded-md px-2.5 py-1 font-mono text-xs transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 ${
                          selected
                            ? "bg-emerald-500/15 text-emerald-300"
                            : "text-zinc-500 hover:text-zinc-300"
                        }`}
                      >
                        {cmd.id}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex-1 p-5 font-mono text-xs sm:text-sm leading-relaxed">
                <div className="flex items-center gap-2 text-zinc-300">
                  <span className="text-emerald-400" aria-hidden="true">$</span>
                  <span>{activeCommand?.command}</span>
                </div>
                <div className="mt-4 space-y-2 text-zinc-400">
                  {activeCommand?.lines.map((line) => (
                    <p key={line} className="break-words">
                      {line}
                    </p>
                  ))}
                </div>
              </div>

              <div className="border-t border-zinc-800/80 px-4 py-3 text-xs text-zinc-500 flex items-center justify-between gap-4">
                <span>Interactive shell preview</span>
                <span className="font-mono text-zinc-400">bash · utf-8</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
