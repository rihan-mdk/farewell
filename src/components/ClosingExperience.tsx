"use client";

import React from "react";

export function ClosingExperience() {
  return (
    <section
      aria-label="Closing page"
      className="relative overflow-hidden bg-navy-deep px-6 py-28 sm:py-36 md:py-44 text-cream"
    >
      {/* Subtle nostalgic echo of the opening cherry blossom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/opening/cherry-blossom.jpg"
          alt=""
          className="h-full w-full object-cover object-bottom blur-[2px] brightness-[0.65] saturate-[0.7]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/85 to-navy" />
      </div>

      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 opacity-70"
      />

      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <div className="mx-auto mb-10 h-px w-12 bg-beige-antique/30" />

        <h2 className="font-serif text-3xl sm:text-5xl font-normal leading-[1.16] tracking-[0.02em] text-cream">
          AND THAT&apos;S WHERE
          <span className="block">OUR CHAPTER WITH YOU ENDS…</span>
        </h2>

        <p className="mt-6 font-serif italic text-xl sm:text-2xl text-dusty-pink/90">
          But not the memories.
        </p>

        <p className="mx-auto mt-8 max-w-lg font-serif text-lg sm:text-xl leading-relaxed text-cream/80">
          You&apos;ll leave these corridors, but a little part of you will
          remain in every laugh, every memory, and every story we tell.
        </p>

        <div className="mt-16 pt-10 border-t border-beige-antique/15">
          <p className="font-sans text-xs sm:text-sm tracking-[0.3em] uppercase leading-loose text-cream/90">
            ONCE A PART OF YIT,
            <span className="block">ALWAYS A PART OF US.</span>
          </p>
        </div>
      </div>
    </section>
  );
}
