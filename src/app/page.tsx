"use client";

import React, { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { OpeningExperience } from "@/components/OpeningExperience";
import { Navbar, type NavSection } from "@/components/Navbar";
import { YearbookSection } from "@/components/YearbookSection";
import { MemoriesSection } from "@/components/MemoriesSection";
import { TheWallSection } from "@/components/TheWallSection";
import { ClosingExperience } from "@/components/ClosingExperience";

export default function Home() {
  const [isExitingCover, setIsExitingCover] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSection>("yearbook");
  const lenisRef = useRef<Lenis | null>(null);

  // Lock background scrolling until the user opens the memory book
  useEffect(() => {
    if (!hasEntered) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [hasEntered]);

  // Initialize Lenis smooth scroll after entering the memory book
  useEffect(() => {
    if (!hasEntered) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [hasEntered]);

  // Track active section in the minimal navbar
  useEffect(() => {
    if (!hasEntered) return;

    const sectionIds: NavSection[] = ["yearbook", "memories", "the-wall"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id as NavSection);
          }
        }
      },
      {
        rootMargin: "-35% 0px -50% 0px",
        threshold: 0.05,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [hasEntered]);

  const handleBeginJourney = () => {
    if (isExitingCover) return;
    setIsExitingCover(true);
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    window.setTimeout(() => {
      setHasEntered(true);
    }, 900);
  };

  const handleNavigate = (id: NavSection) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0, duration: 1.3 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      {!hasEntered && (
        <OpeningExperience
          onBegin={handleBeginJourney}
          isExiting={isExitingCover}
        />
      )}

      <Navbar
        visible={hasEntered || isExitingCover}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      <main
        className={`flex-1 transition-opacity duration-1000 ${
          hasEntered || isExitingCover ? "opacity-100" : "opacity-0"
        }`}
      >
        <YearbookSection />
        <MemoriesSection />
        <TheWallSection />
        <ClosingExperience />
      </main>
    </>
  );
}
