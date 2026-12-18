import React from "react";
import { Cpu, Network, Server, Sparkles } from "lucide-react";
import { BentoGrid, BentoGridItem } from "../ui/bento-grid";
import { TECHNICAL_FOCUS_ITEMS } from "../../data/portfolio";

const FOCUS_ICONS: Record<string, React.ReactNode> = {
  backend: <Server className="h-5 w-5 text-emerald-400" aria-hidden="true" />,
  devops: <Network className="h-5 w-5 text-sky-400" aria-hidden="true" />,
  ai: <Sparkles className="h-5 w-5 text-emerald-400" aria-hidden="true" />,
  iot: <Cpu className="h-5 w-5 text-sky-400" aria-hidden="true" />,
};

const FOCUS_HEADERS: Record<string, React.ReactNode> = {
  backend: (
    <div className="rounded-lg border border-zinc-800/80 bg-[#09090b] p-4 font-mono text-xs text-zinc-400">
      <div className="flex items-center justify-between text-zinc-500">
        <span>http.router</span>
        <span>REST · JSON</span>
      </div>
      <div className="mt-3 space-y-1.5">
        <div className="flex items-center justify-between border-b border-zinc-800/60 pb-1">
          <span className="text-emerald-400">POST /api/auth/session</span>
          <span className="text-zinc-500">validate → issue</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-zinc-300">GET /api/resources</span>
          <span className="text-zinc-500">auth → query</span>
        </div>
      </div>
    </div>
  ),
  devops: (
    <div className="rounded-lg border border-zinc-800/80 bg-[#09090b] p-4 font-mono text-xs text-zinc-400">
      <div className="flex items-center justify-between text-zinc-500">
        <span>linux.vps</span>
        <span>systemd · nginx</span>
      </div>
      <div className="mt-3 space-y-1 text-zinc-300">
        <p>ufw · tls · reverse proxy</p>
        <p className="text-zinc-500">zone A/AAAA → edge node</p>
      </div>
    </div>
  ),
  ai: (
    <div className="rounded-lg border border-zinc-800/80 bg-[#09090b] p-4 font-mono text-xs text-zinc-400">
      <div className="flex items-center justify-between text-zinc-500">
        <span>local.inference</span>
        <span>bot worker</span>
      </div>
      <div className="mt-3 space-y-1 text-zinc-300">
        <p>telegram update → context</p>
        <p className="text-zinc-500">local model → reply stream</p>
      </div>
    </div>
  ),
  iot: (
    <div className="rounded-lg border border-zinc-800/80 bg-[#09090b] p-4 font-mono text-xs text-zinc-400">
      <div className="flex items-center justify-between text-zinc-500">
        <span>mcu.firmware</span>
        <span>Arduino · ESP32</span>
      </div>
      <div className="mt-3 flex items-center justify-between gap-4 border-t border-zinc-800/60 pt-2 text-zinc-300">
        <span>UART TX/RX (HC-05)</span>
        <span className="text-sky-400">PWM → L298N</span>
      </div>
    </div>
  ),
};

export const TechnicalFocusSection: React.FC = () => {
  return (
    <section id="focus" className="border-b border-zinc-800/70 bg-[#09090b] py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
            Technical Focus
          </h2>
          <p className="mt-3 text-base text-zinc-400">
            Four interconnected engineering domains I work across, from application servers down to bare metal.
          </p>
        </div>

        <BentoGrid className="mt-12">
          {TECHNICAL_FOCUS_ITEMS.map((item) => (
            <BentoGridItem
              key={item.id}
              className={item.spanClass}
              header={FOCUS_HEADERS[item.id]}
              icon={FOCUS_ICONS[item.id]}
              title={`${item.index}. ${item.title}`}
              description={item.description}
              footer={
                <p className="text-xs font-mono text-zinc-400">
                  {item.capabilities.join(" · ")}
                </p>
              }
            />
          ))}
        </BentoGrid>
      </div>
    </section>
  );
};
