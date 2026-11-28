"use client";

import React, { useEffect, useState } from "react";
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

  return (
    <>
      {!hasEntered && (
        <OpeningExperience
          onBegin={handleBeginJourney}
          isExiting={isExitingCover}
        />
      )}

      <Navbar visible={hasEntered || isExitingCover} activeSection={activeSection} />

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
