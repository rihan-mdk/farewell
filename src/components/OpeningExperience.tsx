"use client";

import React from "react";
import { ArrowDown } from "lucide-react";

interface OpeningExperienceProps {
  onBegin: () => void;
  isExiting: boolean;
}

export function OpeningExperience({
  onBegin,
  isExiting,
}: OpeningExperienceProps) {
  return (
    <section
      aria-label="Opening Cover"
      className={`fixed inset-0 z-50 flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-navy-deep px-6 py-12 text-cream transition-all duration-1000 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isExiting
          ? "pointer-events-none -translate-y-6 scale-[1.02] opacity-0"
          : "translate-y-0 scale-100 opacity-100"
      }`}
    >
      {/* Cherry blossom atmospheric background with velvety matte finish */}
      <div
        aria-hidden="true"
        className="animate-bg-reveal pointer-events-none absolute inset-0"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/opening/cherry-blossom.jpg"
          alt=""
          className="h-full w-full object-cover object-center opacity-70 blur-[1.5px] brightness-[0.84] contrast-[0.86] saturate-[0.75]"
        />
        {/* Flat matte paper/ink wash to lift blacks and remove digital gloss */}
        <div className="absolute inset-0 bg-[#0D213B]/45 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0B1C33]/75 via-[#102642]/50 to-[#09182C]/88" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,230,211,0.04)_0%,rgba(7,21,40,0.78)_100%)]" />
        {/* Tactile matte paper & 35mm film grain */}
        <div className="paper-texture absolute inset-0 opacity-65" />
        <div className="film-grain absolute inset-0 opacity-90 mix-blend-soft-light" />
      </div>

      {/* Centered editorial composition */}
      <div className="relative z-10 mx-auto flex max-w-2xl flex-col items-center text-center">
        <p
          className="animate-fade-slow font-sans text-[11px] sm:text-xs tracking-[0.34em] uppercase text-cream/75"
          style={{ animationDelay: "350ms" }}
        >
          A LITTLE SOMETHING FROM US
        </p>

        <h1
          className="animate-fade-slow mt-6 sm:mt-8 font-serif text-4xl sm:text-6xl md:text-[4.25rem] font-normal leading-[1.08] tracking-[0.02em] text-cream"
          style={{ animationDelay: "700ms" }}
        >
          A JOURNEY
          <span className="block italic font-normal text-cream/95">
            WE&apos;LL ALWAYS CARRY
          </span>
        </h1>

        <div
          className="animate-fade-slow mt-6 flex items-center gap-4"
          style={{ animationDelay: "1050ms" }}
        >
          <span className="h-px w-8 bg-dusty-pink/55" />
          <p className="font-sans text-[11px] sm:text-xs tracking-[0.32em] uppercase text-cream/85">
            BATCH 2023 — 2026
          </p>
          <span className="h-px w-8 bg-dusty-pink/55" />
        </div>

        <div
          className="animate-fade-slow mt-8 sm:mt-10 max-w-lg space-y-4 font-serif text-lg sm:text-xl leading-relaxed text-cream/85"
          style={{ animationDelay: "1400ms" }}
        >
          <p>
            You came here as students, but somewhere along the way, you became
            memories, inspiration, laughter, and a part of our story.
          </p>
          <p className="italic text-cream/75">
            This is our little way of telling you that you&apos;ll always be
            remembered.
          </p>
        </div>

        <button
          type="button"
          onClick={onBegin}
          className="animate-fade-slow group mt-12 sm:mt-14 inline-flex flex-col items-center gap-3 cursor-pointer focus:outline-none focus-visible:ring-1 focus-visible:ring-cream/60 px-4 py-2"
          style={{ animationDelay: "1850ms" }}
        >
          <span className="font-sans text-[11px] tracking-[0.28em] uppercase text-cream/80 transition-colors duration-300 group-hover:text-cream">
            CLICK TO BEGIN THE JOURNEY
          </span>
          <span className="animate-gentle-nudge flex h-7 w-7 items-center justify-center rounded-full border border-cream/25 text-cream/75 transition-colors duration-300 group-hover:border-cream/55 group-hover:text-cream">
            <ArrowDown className="h-3.5 w-3.5 stroke-[1.5]" />
          </span>
        </button>
      </div>
    </section>
  );
}
