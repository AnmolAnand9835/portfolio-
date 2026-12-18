import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  useTransform,
  useScroll,
  useSpring,
  useReducedMotion,
} from "motion/react";
import { cn } from "../../lib/utils";

export const TracingBeam: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className }) => {
  const ref = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [svgHeight, setSvgHeight] = useState(600);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start center", "end center"],
  });

  useEffect(() => {
    const el = contentRef.current;
    if (!el) return;

    const updateHeight = () => {
      setSvgHeight(el.offsetHeight || 600);
    };

    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const y1 = useSpring(
    useTransform(scrollYProgress, [0, 0.85], [40, svgHeight]),
    {
      stiffness: 420,
      damping: 70,
    }
  );

  const y2 = useSpring(
    useTransform(scrollYProgress, [0, 1], [40, Math.max(40, svgHeight - 160)]),
    {
      stiffness: 420,
      damping: 70,
    }
  );

  return (
    <motion.div
      ref={ref}
      className={cn("relative mx-auto h-full w-full", className)}
    >
      <div className="pointer-events-none absolute left-0 top-2 hidden md:block">
        <div
          className="ml-[19px] flex h-4 w-4 items-center justify-center rounded-full border border-zinc-700 bg-[#09090b]"
          aria-hidden="true"
        >
          <div className="h-2 w-2 rounded-full bg-emerald-400" />
        </div>
        <svg
          viewBox={`0 0 20 ${svgHeight}`}
          width="20"
          height={svgHeight}
          className="ml-2 block"
          aria-hidden="true"
        >
          <path
            d={`M 1 0 V -36 l 18 24 V ${svgHeight * 0.82} l -18 24 V ${svgHeight}`}
            fill="none"
            stroke="#27272a"
            strokeOpacity="0.6"
            strokeWidth="1.25"
          />
          {!prefersReducedMotion && (
            <motion.path
              d={`M 1 0 V -36 l 18 24 V ${svgHeight * 0.82} l -18 24 V ${svgHeight}`}
              fill="none"
              stroke="url(#tracing-beam-gradient)"
              strokeWidth="1.5"
              className="motion-reduce:hidden"
            />
          )}
          <defs>
            <motion.linearGradient
              id="tracing-beam-gradient"
              gradientUnits="userSpaceOnUse"
              x1="0"
              x2="0"
              y1={y1}
              y2={y2}
            >
              <stop stopColor="#10b981" stopOpacity="0" />
              <stop stopColor="#10b981" />
              <stop offset="0.45" stopColor="#34d399" />
              <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
            </motion.linearGradient>
          </defs>
        </svg>
      </div>
      <div ref={contentRef} className="md:pl-14">
        {children}
      </div>
    </motion.div>
  );
};
