"use client";

import React, { useState } from "react";
import { Tape, TapePosition } from "./Tape";

export type PhotoAspect = "portrait" | "landscape" | "square" | "wide" | "tall";
export type PhotoFrameStyle = "torn-white" | "polaroid" | "raw" | "matte";

export interface ScrapbookPhotoProps {
  src: string;
  alt: string;
  caption?: string;
  frameCode?: string;
  aspect?: PhotoAspect;
  frameStyle?: PhotoFrameStyle;
  tape?: TapePosition | "none";
  tapeVariant?: "cream" | "kraft" | "frosted";
  rotationClass?: string;
  className?: string;
  placeholderHint?: string;
}

const aspectClasses: Record<PhotoAspect, string> = {
  portrait: "aspect-[3/4]",
  tall: "aspect-[2/3]",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/10]",
  square: "aspect-square",
};

export function ScrapbookPhoto({
  src,
  alt,
  caption,
  frameCode,
  aspect = "landscape",
  frameStyle = "matte",
  tape = "none",
  tapeVariant = "cream",
  rotationClass = "",
  className = "",
  placeholderHint,
}: ScrapbookPhotoProps) {
  const [imgError, setImgError] = useState(false);

  const isTorn = frameStyle === "torn-white";
  const isPolaroid = frameStyle === "polaroid";
  const isMatte = frameStyle === "matte";

  const frameWrapperClass = isTorn
    ? "bg-offwhite p-2.5 sm:p-3.5 torn-edge-a"
    : isPolaroid
      ? "bg-offwhite p-2.5 pb-7 sm:p-3 sm:pb-9 border border-beige-antique/40"
      : isMatte
        ? "bg-offwhite p-2 sm:p-2.5 border border-beige-antique/35"
        : "";

  const shadowClass = isTorn ? "shadow-scrapbook" : "shadow-photo";

  return (
    <figure
      className={`group relative transition-transform duration-500 ease-out hover:z-10 ${rotationClass} ${className}`}
    >
      {tape !== "none" && <Tape position={tape} variant={tapeVariant} />}

      <div className={shadowClass}>
        <div className={`relative ${frameWrapperClass}`}>
          <div
            className={`relative w-full overflow-hidden bg-paper-warm ${aspectClasses[aspect]}`}
          >
            {!imgError ? (
              // Standard img tag ensures zero friction when dropping local photos into public/images/
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={src}
                alt={alt}
                loading="lazy"
                onError={() => setImgError(true)}
                className="h-full w-full object-cover object-center contrast-[0.96] saturate-[0.92] transition-transform duration-700 ease-out group-hover:scale-[1.015]"
              />
            ) : (
              <div className="paper-texture relative flex h-full w-full flex-col justify-between border border-beige-antique/50 bg-[#E6D6C1] p-4 sm:p-5 text-navy/70">
                {/* Subtle analog viewfinder corner marks */}
                <span className="pointer-events-none absolute top-3 left-3 h-3 w-3 border-t border-l border-brown-muted/40" />
                <span className="pointer-events-none absolute top-3 right-3 h-3 w-3 border-t border-r border-brown-muted/40" />
                <span className="pointer-events-none absolute bottom-3 left-3 h-3 w-3 border-b border-l border-brown-muted/40" />
                <span className="pointer-events-none absolute bottom-3 right-3 h-3 w-3 border-b border-r border-brown-muted/40" />

                <div className="flex items-center justify-between text-[10px] tracking-[0.2em] uppercase text-brown-muted">
                  <span>{frameCode || "35MM ARCHIVE"}</span>
                  <span>23—26</span>
                </div>

                <div className="my-auto flex flex-col items-center text-center px-2">
                  <p className="font-serif italic text-base sm:text-lg text-navy/65">
                    {alt}
                  </p>
                  {placeholderHint && (
                    <p className="mt-1.5 font-sans text-[10px] tracking-[0.14em] uppercase text-brown-muted/80">
                      {placeholderHint}
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between text-[9px] tracking-[0.16em] uppercase text-brown-muted/70">
                  <span>AIML KEEPSAKE</span>
                  <span>KODAK PORTRA</span>
                </div>
              </div>
            )}

            {/* Subtle matte film sheen */}
            <div
              aria-hidden="true"
              className="film-grain pointer-events-none absolute inset-0 opacity-45 mix-blend-multiply"
            />
          </div>

          {isPolaroid && caption && (
            <figcaption className="mt-3 text-center font-hand text-base sm:text-lg leading-tight text-navy/80">
              {caption}
            </figcaption>
          )}
        </div>
      </div>

      {!isPolaroid && caption && (
        <figcaption className="mt-2.5 flex items-baseline justify-between gap-3 px-0.5">
          <span className="font-serif italic text-sm sm:text-[15px] text-navy/80">
            {caption}
          </span>
          {frameCode && (
            <span className="shrink-0 font-sans text-[10px] tracking-[0.18em] uppercase text-brown-muted">
              {frameCode}
            </span>
          )}
        </figcaption>
      )}
    </figure>
  );
}
