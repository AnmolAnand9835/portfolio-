import React, { useState } from "react";
import { Check, Copy, ExternalLink, Github, Mail } from "lucide-react";
import { PORTFOLIO_PROFILE } from "../../data/portfolio";

interface FooterProps {
  onContactClick: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onContactClick }) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="bg-[#09090b] py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 gap-10 border-b border-zinc-800/80 pb-12 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-zinc-100 sm:text-3xl">
              Let&apos;s build something solid.
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-relaxed text-zinc-400">
              Open to backend engineering work, systems experiments, and technical conversations.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 md:col-span-5 md:justify-end">
            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center gap-2 rounded-lg bg-emerald-500 px-4 py-2.5 text-xs font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              Send Message
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-[#101013] px-4 py-2.5 text-xs font-medium text-zinc-300 transition-colors hover:border-zinc-700 hover:text-zinc-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                  Email Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy Email
                </>
              )}
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} {PORTFOLIO_PROFILE.name}. Developer &amp; Systems Enthusiast.
          </p>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-zinc-400">
            <a
              href={PORTFOLIO_PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={PORTFOLIO_PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded"
            >
              LinkedIn
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={PORTFOLIO_PROFILE.xUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 transition-colors hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded"
            >
              X / Twitter
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
            <a
              href={`mailto:${PORTFOLIO_PROFILE.email}`}
              className="inline-flex items-center gap-1 transition-colors hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded"
            >
              {PORTFOLIO_PROFILE.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
