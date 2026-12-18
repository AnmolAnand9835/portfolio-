import React from "react";
import { TextGenerateEffect } from "../ui/text-generate-effect";
import { ABOUT_STATEMENT } from "../../data/portfolio";

export const AboutSection: React.FC = () => {
  return (
    <section id="about" className="border-b border-zinc-800/70 bg-[#09090b] py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
              About Me
            </h2>
            <p className="mt-2 text-sm text-zinc-400">
              Background &amp; engineering perspective
            </p>
          </div>

          <div className="lg:col-span-8">
            <TextGenerateEffect
              words={ABOUT_STATEMENT}
              className="text-lg leading-relaxed text-zinc-200 sm:text-xl sm:leading-relaxed"
            />

            <div className="mt-10 grid grid-cols-1 gap-6 border-t border-zinc-800/80 pt-8 sm:grid-cols-3">
              <div>
                <p className="text-xs font-medium text-zinc-500">Path</p>
                <p className="mt-1.5 text-sm font-medium text-zinc-200">
                  Self-taught developer
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-zinc-500">Experience</p>
                <p className="mt-1.5 text-sm font-medium text-zinc-200 tabular-nums">
                  Around 3 years programming
                </p>
              </div>
              <div>
                <p className="text-xs font-medium text-zinc-500">Core Interests</p>
                <p className="mt-1.5 text-sm font-medium text-zinc-200">
                  Backend · Linux · AI · IoT
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
