import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { MotionConfig } from "motion/react";
import { FloatingNav } from "./components/ui/floating-navbar";
import { TopHeader } from "./components/portfolio/TopHeader";
import { HeroSection } from "./components/portfolio/HeroSection";
import { AboutSection } from "./components/portfolio/AboutSection";
import { TechnicalFocusSection } from "./components/portfolio/TechnicalFocusSection";
import { ExperienceSection } from "./components/portfolio/ExperienceSection";
import { Footer } from "./components/portfolio/Footer";
import type { ProjectItem } from "./data/portfolio";

const ProjectsSection = lazy(() => import("./components/portfolio/ProjectsSection"));
const ExploringSection = lazy(() => import("./components/portfolio/ExploringSection"));
const ProjectDetailModal = lazy(() => import("./components/portfolio/ProjectDetailModal"));
const ContactModal = lazy(() => import("./components/portfolio/ContactModal"));

const FLOATING_NAV_ITEMS = [
  { name: "About", link: "#about" },
  { name: "Focus", link: "#focus" },
  { name: "Projects", link: "#projects" },
  { name: "Exploring", link: "#exploring" },
];

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [contactOpen, setContactOpen] = useState(false);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = useCallback((href: string) => {
    const target = document.querySelector(href);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target as HTMLElement, { offset: -16 });
    } else {
      target.scrollIntoView({ behavior: "auto" });
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09090b] text-zinc-100">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-emerald-500 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-zinc-950"
        >
          Skip to content
        </a>

        <TopHeader
          onNavigate={scrollToSection}
          onContactClick={() => setContactOpen(true)}
        />

        <FloatingNav
          navItems={FLOATING_NAV_ITEMS}
          onNavigate={scrollToSection}
          onContactClick={() => setContactOpen(true)}
          className="hidden sm:flex"
        />

        <main id="main-content">
          <HeroSection
            onExploreWork={() => scrollToSection("#projects")}
            onContactClick={() => setContactOpen(true)}
          />

          <AboutSection />

          <TechnicalFocusSection />

          <ExperienceSection />

          <Suspense
            fallback={
              <section
                id="projects"
                className="border-b border-zinc-800/70 bg-[#09090b] py-20 md:py-24"
              >
                <div className="mx-auto max-w-6xl px-6 text-sm text-zinc-500">
                  Loading projects...
                </div>
              </section>
            }
          >
            <ProjectsSection onSelectProject={setSelectedProject} />
          </Suspense>

          <Suspense
            fallback={
              <section
                id="exploring"
                className="border-b border-zinc-800/70 bg-[#09090b] py-20 md:py-24"
              >
                <div className="mx-auto max-w-6xl px-6 text-sm text-zinc-500">
                  Loading exploration notes...
                </div>
              </section>
            }
          >
            <ExploringSection />
          </Suspense>
        </main>

        <Footer onContactClick={() => setContactOpen(true)} />

        <Suspense fallback={null}>
          {selectedProject && (
            <ProjectDetailModal
              project={selectedProject}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </Suspense>

        <Suspense fallback={null}>
          {contactOpen && (
            <ContactModal
              open={contactOpen}
              onClose={() => setContactOpen(false)}
            />
          )}
        </Suspense>
      </div>
    </MotionConfig>
  );
}
