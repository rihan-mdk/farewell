"use client";

import React from "react";

export type NavSection = "yearbook" | "memories" | "the-wall";

interface NavbarProps {
  visible: boolean;
  activeSection: NavSection;
  onNavigate?: (id: NavSection) => void;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: "yearbook", label: "Year Book" },
  { id: "memories", label: "Memories" },
  { id: "the-wall", label: "The Wall" },
];

export function Navbar({ visible, activeSection, onNavigate }: NavbarProps) {
  const handleScrollTo = (id: NavSection) => {
    if (onNavigate) {
      onNavigate(id);
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`fixed top-4 sm:top-6 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2rem)] max-w-md transition-all duration-700 ease-out ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-8 opacity-0"
      }`}
    >
      <nav
        aria-label="Memory book sections"
        className="rounded-full border border-cream/15 bg-navy/60 px-5 sm:px-7 py-3 text-cream shadow-[0_8px_32px_rgba(7,21,40,0.28)] backdrop-blur-xl supports-[backdrop-filter]:bg-navy/55"
      >
        <ul className="flex items-center justify-center gap-4 sm:gap-7">
          {NAV_ITEMS.map((item, idx) => {
            const isActive = activeSection === item.id;
            return (
              <React.Fragment key={item.id}>
                {idx > 0 && (
                  <li
                    aria-hidden="true"
                    className="text-cream/30 text-[10px] select-none"
                  >
                    ·
                  </li>
                )}
                <li>
                  <button
                    type="button"
                    onClick={() => handleScrollTo(item.id)}
                    className={`cursor-pointer relative py-0.5 font-sans text-[11px] sm:text-xs tracking-[0.16em] uppercase transition-colors duration-300 whitespace-nowrap ${
                      isActive
                        ? "text-cream"
                        : "text-cream/65 hover:text-cream"
                    }`}
                  >
                    {item.label}
                    <span
                      className={`absolute left-0 right-0 -bottom-0.5 h-px bg-dusty-pink/85 transition-transform duration-300 origin-center ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </button>
                </li>
              </React.Fragment>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
