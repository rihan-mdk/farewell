"use client";

import React from "react";
import { ScrapbookPhoto } from "@/components/scrapbook/ScrapbookPhoto";
import { TornPaper } from "@/components/scrapbook/TornPaper";
import { YEARBOOK_INTRO, YEARBOOK_SPREADS } from "@/data/yearbook";

export function YearbookSection() {
  const [spreadOne, spreadTwo, spreadThree] = YEARBOOK_SPREADS;

  return (
    <section
      id="yearbook"
      aria-labelledby="yearbook-heading"
      className="paper-texture relative scroll-mt-14 overflow-hidden bg-cream px-5 pt-28 pb-24 sm:px-10 sm:pt-36 sm:pb-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Editorial Section Header */}
        <header className="mb-16 sm:mb-24 max-w-2xl">
          <p className="font-sans text-[11px] tracking-[0.28em] uppercase text-brown-muted">
            {YEARBOOK_INTRO.label}
          </p>
          <h2
            id="yearbook-heading"
            className="mt-3 font-serif text-4xl sm:text-6xl font-normal tracking-[0.01em] text-navy"
          >
            {YEARBOOK_INTRO.title}
          </h2>
          <p className="mt-4 font-serif italic text-lg sm:text-xl leading-relaxed text-navy/75">
            {YEARBOOK_INTRO.subtitle}
          </p>
          <div className="mt-6 h-px w-16 bg-brown-muted/35" />
        </header>

        {/* SPREAD 1: The Faces We'll Remember */}
        {spreadOne && (
          <div className="mb-24 sm:mb-32">
            <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-b border-beige-antique/60 pb-3">
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-navy">
                {spreadOne.category}
              </h3>
              <p className="font-serif italic text-sm sm:text-base text-brown-muted">
                {spreadOne.note}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
              {/* Large focal photograph */}
              <div className="md:col-span-7">
                <ScrapbookPhoto {...spreadOne.photos[0]} />
              </div>

              {/* Two smaller varied photographs */}
              <div className="md:col-span-5 flex flex-col gap-10 md:pt-8">
                <div className="w-4/5 sm:w-3/4 md:w-5/6 self-end md:self-start">
                  <ScrapbookPhoto {...spreadOne.photos[1]} />
                </div>
                <div className="w-4/5 sm:w-3/4 md:w-4/5 self-start md:self-end">
                  <ScrapbookPhoto {...spreadOne.photos[2]} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SPREAD 2: The Little Things (Layered paper sheet behind collage) */}
        {spreadTwo && (
          <div className="mb-24 sm:mb-32">
            <TornPaper
              shade="warm"
              edge="b"
              className="mx-auto"
            >
              <div className="px-5 py-10 sm:px-10 sm:py-14 md:px-14">
                <div className="mb-10 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2">
                  <h3 className="font-serif text-2xl sm:text-3xl font-normal text-navy">
                    {spreadTwo.category}
                  </h3>
                  <span className="font-sans text-[10px] tracking-[0.22em] uppercase text-brown-muted">
                    PRESSED MEMORIES
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-10 items-center">
                  <div className="md:col-span-5 max-w-sm mx-auto w-full">
                    <ScrapbookPhoto {...spreadTwo.photos[0]} />
                  </div>

                  <div className="md:col-span-7 flex flex-col gap-8">
                    <ScrapbookPhoto {...spreadTwo.photos[1]} />
                    <blockquote className="border-l border-brown-muted/40 pl-4 font-serif italic text-base sm:text-lg text-navy/80 max-w-md">
                      &ldquo;{spreadTwo.note}&rdquo;
                    </blockquote>
                  </div>
                </div>
              </div>
            </TornPaper>
          </div>
        )}

        {/* SPREAD 3: The Moments That Made Us & The People Who Made It Special */}
        {spreadThree && (
          <div>
            <div className="mb-8 sm:mb-10 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 border-b border-beige-antique/60 pb-3">
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-navy">
                {spreadThree.category}
              </h3>
              <p className="font-serif italic text-sm sm:text-base text-brown-muted">
                {spreadThree.note}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
              <div className="md:col-span-6 md:pt-4">
                <ScrapbookPhoto {...spreadThree.photos[0]} />
              </div>
              <div className="md:col-span-3 w-4/5 sm:w-2/3 md:w-full mx-auto">
                <ScrapbookPhoto {...spreadThree.photos[1]} />
              </div>
              <div className="md:col-span-3 w-4/5 sm:w-2/3 md:w-full mx-auto md:pt-12">
                <ScrapbookPhoto {...spreadThree.photos[2]} />
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
