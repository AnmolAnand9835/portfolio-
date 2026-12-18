import React, { useEffect } from "react";
import { ExternalLink, X } from "lucide-react";
import type { ProjectItem } from "../../data/portfolio";

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  const dialogRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    dialogRef.current?.focus();
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.stopPropagation();
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="w-full max-w-2xl overflow-hidden rounded-xl border border-zinc-800 bg-[#0d0d10] shadow-2xl focus:outline-none"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-800 px-6 py-4">
          <div>
            <p className="font-mono text-xs text-emerald-400">
              {project.category} · {project.stack.join(" · ")}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-xl font-semibold text-zinc-100"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={`Close ${project.title} details`}
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-zinc-800 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-[75vh] overflow-y-auto p-6 space-y-6">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-zinc-800 bg-[#09090b]">
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-zinc-200">
              Overview
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              {project.summary}
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-zinc-200">
              Architecture Notes
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              {project.architectureNote}
            </p>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold text-zinc-200">
              Key Implementation Details
            </h4>
            <ul className="mt-2 space-y-2 text-sm text-zinc-400">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5">
                  <span className="mt-1.5 font-mono text-xs text-emerald-400" aria-hidden="true">
                    -
                  </span>
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 border-t border-zinc-800 px-6 py-4">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-emerald-400 transition-colors hover:text-emerald-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded"
          >
            View on GitHub
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-zinc-700 px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetailModal;
