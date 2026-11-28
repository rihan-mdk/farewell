"use client";

import React, { useEffect, useRef, useState } from "react";
import { ScrapbookPhoto } from "@/components/scrapbook/ScrapbookPhoto";
import {
  MEMORIES_INTRO,
  MEMORY_CHAPTERS,
  type MemoryChapter,
} from "@/data/memories";

function ChapterBlock({
  chapter,
  index,
}: {
  chapter: MemoryChapter;
  index: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={`relative border-t border-beige-antique/60 pt-14 sm:pt-20 transition-all duration-1000 ease-out ${
        isVisible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
    >
      {/* Chapter Header */}
      <div className="mb-10 sm:mb-14 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-end">
        <div className="md:col-span-5 flex items-baseline gap-4">
          <span className="font-serif text-5xl sm:text-7xl md:text-[5.25rem] font-normal leading-none tracking-tight text-navy">
            {chapter.year}
          </span>
          <span className="font-sans text-[10px] tracking-[0.26em] uppercase text-brown-muted">
            0{index + 1}
          </span>
        </div>

        <div className="md:col-span-7">
          <p className="font-sans text-[11px] tracking-[0.26em] uppercase text-brown-muted">
            {chapter.title}
          </p>
          <p className="mt-2 font-serif italic text-xl sm:text-2xl leading-relaxed text-navy/85">
            &ldquo;{chapter.caption}&rdquo;
          </p>
        </div>
      </div>

      {/* Distinct Layouts Per Year */}
      {chapter.layout === "asymmetric-hero" && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-start">
          <div className="md:col-span-8">
            <ScrapbookPhoto {...chapter.photos[0]} />
          </div>
          <div className="md:col-span-4 md:pt-12 flex flex-col gap-6">
            <div className="w-4/5 sm:w-2/3 md:w-full mx-auto">
              <ScrapbookPhoto {...chapter.photos[1]} />
            </div>
            {chapter.marginNote && (
              <p className="font-hand text-lg text-brown-muted px-2">
                {chapter.marginNote}
              </p>
            )}
          </div>
        </div>
      )}

      {chapter.layout === "editorial-trio" && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8 items-center">
          <div className="md:col-span-5 max-w-sm mx-auto w-full">
            <ScrapbookPhoto {...chapter.photos[0]} />
          </div>
          <div className="md:col-span-7 flex flex-col gap-10">
            <div className="md:w-11/12">
              <ScrapbookPhoto {...chapter.photos[1]} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <div className="sm:col-span-6 w-4/5 sm:w-full mx-auto">
                <ScrapbookPhoto {...chapter.photos[2]} />
              </div>
              {chapter.marginNote && (
                <p className="sm:col-span-6 font-serif italic text-base text-brown-muted leading-relaxed">
                  {chapter.marginNote}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {chapter.layout === "cinematic-spread" && (
        <div className="space-y-10 sm:space-y-12">
          <div className="w-full">
            <ScrapbookPhoto {...chapter.photos[0]} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-start">
            <div className="sm:col-span-5 sm:col-start-2">
              <ScrapbookPhoto {...chapter.photos[1]} />
            </div>
            <div className="sm:col-span-5 sm:pt-8">
              <ScrapbookPhoto {...chapter.photos[2]} />
              {chapter.marginNote && (
                <p className="mt-6 font-hand text-lg text-brown-muted">
                  {chapter.marginNote}
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {chapter.layout === "quiet-duo" && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-10 items-center">
          <div className="md:col-span-5 md:col-start-2 max-w-sm mx-auto w-full">
            <ScrapbookPhoto {...chapter.photos[0]} />
          </div>
          <div className="md:col-span-6 flex flex-col gap-6">
            <ScrapbookPhoto {...chapter.photos[1]} />
            {chapter.marginNote && (
              <p className="font-serif italic text-base text-brown-muted pl-1">
                {chapter.marginNote}
              </p>
            )}
          </div>
        </div>
      )}
    </article>
  );
}

export function MemoriesSection() {
  return (
    <section
      id="memories"
      aria-labelledby="memories-heading"
      className="paper-texture relative scroll-mt-14 overflow-hidden bg-offwhite px-5 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <header className="mb-16 sm:mb-24 max-w-2xl">
          <p className="font-sans text-[11px] tracking-[0.28em] uppercase text-brown-muted">
            {MEMORIES_INTRO.label}
          </p>
          <h2
            id="memories-heading"
            className="mt-3 font-serif text-4xl sm:text-6xl font-normal tracking-[0.01em] text-navy"
          >
            {MEMORIES_INTRO.title}
          </h2>
          <p className="mt-4 font-serif italic text-lg sm:text-xl leading-relaxed text-navy/75">
            {MEMORIES_INTRO.subtitle}
          </p>
        </header>

        {/* Year-by-year Chapters */}
        <div className="space-y-24 sm:space-y-32">
          {MEMORY_CHAPTERS.map((chapter, index) => (
            <ChapterBlock key={chapter.year} chapter={chapter} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
