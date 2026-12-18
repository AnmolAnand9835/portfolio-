import React from "react";
import { cn } from "../../lib/utils";

export const BentoGrid: React.FC<{
  className?: string;
  children?: React.ReactNode;
}> = ({ className, children }) => {
  return (
    <div
      className={cn(
        "mx-auto grid max-w-7xl grid-cols-1 gap-4 md:grid-cols-3",
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem: React.FC<{
  className?: string;
  title?: string | React.ReactNode;
  description?: string | React.ReactNode;
  header?: React.ReactNode;
  icon?: React.ReactNode;
  footer?: React.ReactNode;
}> = ({ className, title, description, header, icon, footer }) => {
  return (
    <div
      className={cn(
        "group/bento row-span-1 flex flex-col justify-between space-y-4 rounded-xl border border-zinc-800/80 bg-[#101013] p-6 transition-colors duration-200 hover:border-zinc-700",
        className
      )}
    >
      {header && <div>{header}</div>}
      <div className="transition duration-200 group-hover/bento:translate-x-1">
        {icon && <div className="mb-3">{icon}</div>}
        <h3 className="font-display text-lg font-semibold tracking-tight text-zinc-100">
          {title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400">
          {description}
        </p>
        {footer && <div className="mt-4 pt-3 border-t border-zinc-800/70">{footer}</div>}
      </div>
    </div>
  );
};
