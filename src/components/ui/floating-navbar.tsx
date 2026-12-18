import React, { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
} from "motion/react";
import { cn } from "../../lib/utils";

export interface FloatingNavItem {
  name: string;
  link: string;
}

interface FloatingNavProps {
  navItems: FloatingNavItem[];
  className?: string;
  onNavigate?: (href: string) => void;
  onContactClick?: () => void;
}

export const FloatingNav: React.FC<FloatingNavProps> = ({
  navItems,
  className,
  onNavigate,
  onContactClick,
}) => {
  const { scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useMotionValueEvent(scrollYProgress, "change", (current) => {
    if (typeof current === "number") {
      const previous = scrollYProgress.getPrevious() ?? 0;
      const direction = current - previous;

      if (current < 0.04) {
        setVisible(false);
      } else {
        if (direction < 0) {
          setVisible(true);
        } else {
          setVisible(false);
        }
      }
    }
  });

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, link: string) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(link);
    }
  };

  return (
    <AnimatePresence mode="wait">
      <motion.nav
        aria-label="Floating section navigation"
        initial={{
          opacity: 1,
          y: -100,
        }}
        animate={{
          y: visible ? 0 : -100,
          opacity: visible ? 1 : 0,
        }}
        transition={{
          duration: prefersReducedMotion ? 0.01 : 0.2,
          ease: [0.16, 1, 0.3, 1],
        }}
        className={cn(
          "fixed inset-x-0 top-4 z-50 mx-auto flex max-w-fit items-center justify-center gap-4 rounded-xl border border-zinc-800 bg-[#0d0d10]/95 px-4 py-2 shadow-lg backdrop-blur-md",
          className
        )}
      >
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "#hero")}
          className="font-display text-sm font-semibold tracking-tight text-zinc-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded px-1"
        >
          Anmol
        </a>

        <div className="h-3.5 w-px bg-zinc-800" aria-hidden="true" />

        <div className="flex items-center gap-4">
          {navItems.map((navItem) => (
            <a
              key={navItem.link}
              href={navItem.link}
              onClick={(e) => handleNavClick(e, navItem.link)}
              className="text-xs font-medium text-zinc-400 transition-colors hover:text-zinc-100 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded px-1 py-1"
            >
              {navItem.name}
            </a>
          ))}
        </div>

        <button
          type="button"
          onClick={onContactClick}
          className="rounded-lg border border-emerald-500/40 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300 transition-colors hover:bg-emerald-500/20 hover:text-emerald-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
        >
          Contact
        </button>
      </motion.nav>
    </AnimatePresence>
  );
};
