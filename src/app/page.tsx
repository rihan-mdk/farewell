"use client";

import React, { useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import { OpeningExperience } from "@/components/OpeningExperience";
import { Navbar, type NavSection } from "@/components/Navbar";
import { YearbookSection } from "@/components/YearbookSection";
import { MemoriesSection } from "@/components/MemoriesSection";
import { TheWallSection } from "@/components/TheWallSection";

const SECTION_IDS: NavSection[] = ["yearbook", "memories", "the-wall"];

export default function Home() {
  const [isExitingCover, setIsExitingCover] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [activeSection, setActiveSection] = useState<NavSection>("yearbook");
  const lenisRef = useRef<Lenis | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Attempt background audio playback on mount or first user interaction
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = 0.65;

    const tryPlay = () => {
      if (!audio.paused) return;
      void audio.play().catch(() => {
        // Browser blocked autoplay before user gesture; handled on click
      });
    };

    tryPlay();
    window.addEventListener("pointerdown", tryPlay, { once: true });
    window.addEventListener("keydown", tryPlay, { once: true });

    return () => {
      window.removeEventListener("pointerdown", tryPlay);
      window.removeEventListener("keydown", tryPlay);
    };
  }, []);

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

  // Initialize Lenis smooth scroll and track active section accurately
  useEffect(() => {
    if (!hasEntered) return;

    const updateActiveSection = () => {
      const marker = window.innerHeight * 0.35;
      let current: NavSection = "yearbook";

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= marker) {
          current = id;
        }
      }

      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;
    lenis.on("scroll", updateActiveSection);
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection, { passive: true });
    updateActiveSection();

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [hasEntered]);

  const handleBeginJourney = () => {
    if (audioRef.current && audioRef.current.paused) {
      void audioRef.current.play().catch(() => {});
    }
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
    setActiveSection(id);
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: 0, duration: 1.3 });
    } else {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/bg_audio.mpeg"
        loop
        preload="auto"
        aria-hidden="true"
      />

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
      </main>
    </>
  );
}
