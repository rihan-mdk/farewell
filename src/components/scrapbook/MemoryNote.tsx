import React from "react";
import { Tape, TapePosition } from "./Tape";

export type NotePaperShade = "cream" | "warm" | "offwhite" | "antique";
export type NoteEdgeStyle = "torn-a" | "torn-b" | "clean" | "folded";

export interface MemoryNoteProps {
  message: string;
  author: string;
  context?: string;
  shade?: NotePaperShade;
  edge?: NoteEdgeStyle;
  tape?: TapePosition | "none";
  rotationClass?: string;
  className?: string;
}

const shadeClasses: Record<NotePaperShade, string> = {
  cream: "bg-cream text-navy",
  warm: "bg-paper-warm text-navy",
  offwhite: "bg-offwhite text-navy",
  antique: "bg-[#DFCCB5] text-navy",
};

export function MemoryNote({
  message,
  author,
  context,
  shade = "cream",
  edge = "torn-a",
  tape = "top-center",
  rotationClass = "",
  className = "",
}: MemoryNoteProps) {
  const edgeClass =
    edge === "torn-a"
      ? "torn-edge-a"
      : edge === "torn-b"
        ? "torn-edge-b"
        : "";

  return (
    <article
      className={`relative transition-transform duration-500 ease-out hover:z-10 ${rotationClass} ${className}`}
    >
      {tape !== "none" && <Tape position={tape} variant="kraft" />}

      <div className="shadow-note">
        <div
          className={`paper-texture relative p-6 sm:p-8 ${shadeClasses[shade]} ${edgeClass}`}
        >
          {/* Subtle folded corner detail when edge === 'folded' */}
          {edge === "folded" && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 h-6 w-6 bg-gradient-to-tl from-navy/15 via-beige-antique/60 to-transparent"
              style={{ clipPath: "polygon(100% 0, 0 100%, 100% 100%)" }}
            />
          )}

          {/* Faint ruled-paper hairline accent */}
          <div className="mb-4 h-px w-8 bg-brown-muted/35" />

          <p className="font-serif text-lg sm:text-[19px] leading-relaxed text-navy/90">
            &ldquo;{message}&rdquo;
          </p>

          <footer className="mt-5 flex items-baseline justify-between gap-2 border-t border-brown-muted/20 pt-3">
            <span className="font-hand text-lg text-navy/85">{author}</span>
            {context && (
              <span className="font-sans text-[10px] tracking-[0.18em] uppercase text-brown-muted">
                {context}
              </span>
            )}
          </footer>
        </div>
      </div>
    </article>
  );
}
