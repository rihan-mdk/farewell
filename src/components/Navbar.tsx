"use client";

import React from "react";

export type NavSection = "yearbook" | "memories" | "the-wall";

interface NavbarProps {
  visible: boolean;
  activeSection: NavSection;
}

const NAV_ITEMS: { id: NavSection; label: string }[] = [
  { id: "yearbook", label: "YEARBOOK" },
  { id: "memories", label: "MEMORIES" },
  { id: "the-wall", label: "THE WALL" },
];

export function Navbar({ visible, activeSection }: NavbarProps) {
  const handleScrollTo = (id: NavSection) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-700 ease-out ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none -translate-y-full opacity-0"
      }`}
    >
      <nav
        aria-label="Memory book sections"
        className="border-b border-beige-antique/15 bg-navy/95 backdrop-blur-md text-cream"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-8 py-3.5 sm:py-4">
          <div className="flex items-baseline gap-3">
            <a
              href="#yearbook"
              onClick={(e) => {
                e.preventDefault();
                handleScrollTo("yearbook");
              }}
              className="font-serif text-base sm:text-lg tracking-[0.14em] text-cream/95 transition-opacity hover:opacity-80"
            >
              23—26
            </a>
            <span className="hidden md:inline-block h-3 w-px bg-beige-antique/25" />
            <span className="hidden md:inline-block font-sans text-[10px] tracking-[0.22em] uppercase text-cream/55">
              MADE WITH LOVE, BY YOUR JUNIORS
            </span>
          </div>

          <ul className="flex items-center gap-3 sm:gap-6">
            {NAV_ITEMS.map((item, idx) => {
              const isActive = activeSection === item.id;
              return (
                <React.Fragment key={item.id}>
                  {idx > 0 && (
                    <li
                      aria-hidden="true"
                      className="text-cream/25 text-[10px] select-none"
                    >
                      ·
                    </li>
                  )}
                  <li>
                    <button
                      type="button"
                      onClick={() => handleScrollTo(item.id)}
                      className={`cursor-pointer relative py-1 font-sans text-[10px] sm:text-[11px] tracking-[0.2em] sm:tracking-[0.24em] uppercase transition-colors duration-300 ${
                        isActive
                          ? "text-cream"
                          : "text-cream/60 hover:text-cream/90"
                      }`}
                    >
                      {item.label}
                      <span
                        className={`absolute left-0 right-0 -bottom-0.5 h-px bg-dusty-pink/80 transition-transform duration-300 origin-center ${
                          isActive ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </button>
                  </li>
                </React.Fragment>
              );
            })}
          </ul>
        </div>
      </nav>
    </header>
  );
}
