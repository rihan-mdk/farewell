"use client";

import React, { useState, useSyncExternalStore } from "react";
import { MemoryNote, type NoteEdgeStyle, type NotePaperShade } from "@/components/scrapbook/MemoryNote";
import { LeInviteOpening } from "@/components/ui/le-invite-scroll-to-unwrap";
import { INITIAL_WALL_NOTES, WALL_INTRO, type WallNote } from "@/data/wall";

const STORAGE_KEY = "aiml-farewell-wall-notes-v1";
const WALL_EVENT = "aiml-wall-notes-updated";

const SHADES: NotePaperShade[] = ["cream", "offwhite", "warm", "antique"];
const EDGES: NoteEdgeStyle[] = ["torn-a", "torn-b", "folded", "clean"];
const ROTATIONS = [
  "md:-rotate-[1.2deg]",
  "md:rotate-[1deg]",
  "md:-rotate-[0.7deg]",
  "md:rotate-[1.5deg]",
];

const EMPTY_RAW = "[]";

function subscribeWallNotes(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(WALL_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(WALL_EVENT, callback);
  };
}

function getWallNotesSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? EMPTY_RAW;
  } catch {
    return EMPTY_RAW;
  }
}

function getServerSnapshot(): string {
  return EMPTY_RAW;
}

export function TheWallSection() {
  const savedRaw = useSyncExternalStore(
    subscribeWallNotes,
    getWallNotesSnapshot,
    getServerSnapshot
  );

  let customNotes: WallNote[] = [];
  try {
    const parsed = JSON.parse(savedRaw) as WallNote[];
    if (Array.isArray(parsed)) {
      customNotes = parsed;
    }
  } catch {
    customNotes = [];
  }

  const notes = [...INITIAL_WALL_NOTES, ...customNotes];
  const [isComposing, setIsComposing] = useState(false);
  const [message, setMessage] = useState("");
  const [author, setAuthor] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedMessage = message.trim();
    if (!trimmedMessage) return;

    const index = notes.length;
    const newNote: WallNote = {
      id: `local-${Date.now()}`,
      message: trimmedMessage,
      author: author.trim() ? `— ${author.trim()}` : "— A Junior",
      context: "AIML",
      shade: SHADES[index % SHADES.length],
      edge: EDGES[index % EDGES.length],
      tape: index % 2 === 0 ? "top-center" : "top-left",
      rotationClass: ROTATIONS[index % ROTATIONS.length],
    };

    try {
      const nextCustom = [...customNotes, newNote];
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(nextCustom));
      window.dispatchEvent(new Event(WALL_EVENT));
    } catch {
      // Ignore storage write errors
    }

    setMessage("");
    setAuthor("");
    setIsComposing(false);
  };

  return (
    <section
      id="the-wall"
      aria-labelledby="wall-heading"
      className="relative scroll-mt-14 overflow-x-clip bg-navy px-5 pt-24 pb-12 sm:px-10 sm:pt-32 sm:pb-16 text-cream"
    >
      <div
        aria-hidden="true"
        className="film-grain pointer-events-none absolute inset-0 opacity-60"
      />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Section Header */}
        <header className="mb-16 sm:mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="max-w-xl">
            <p className="font-sans text-[11px] tracking-[0.28em] uppercase text-beige-antique/70">
              {WALL_INTRO.label}
            </p>
            <h2
              id="wall-heading"
              className="mt-3 font-serif text-4xl sm:text-6xl font-normal tracking-[0.01em] text-cream"
            >
              {WALL_INTRO.title}
            </h2>
            <p className="mt-4 font-serif italic text-lg sm:text-xl leading-relaxed text-cream/75">
              {WALL_INTRO.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsComposing((prev) => !prev)}
            className="cursor-pointer self-start md:self-auto border-b border-beige-antique/40 pb-1 font-sans text-[11px] tracking-[0.24em] uppercase text-cream/80 transition-colors hover:border-cream hover:text-cream"
          >
            {isComposing ? "CLOSE NOTE" : "PIN A NOTE TO THE WALL"}
          </button>
        </header>

        {/* Minimal, tasteful note composer */}
        {isComposing && (
          <form
            onSubmit={handleSubmit}
            className="mb-16 mx-auto max-w-xl bg-cream p-6 sm:p-8 text-navy shadow-note torn-edge-a"
          >
            <p className="font-sans text-[10px] tracking-[0.24em] uppercase text-brown-muted">
              WRITE A KEEPSAKE NOTE
            </p>
            <textarea
              required
              rows={3}
              maxLength={280}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Write something you want your seniors to carry with them..."
              className="mt-4 w-full resize-none border-b border-brown-muted/35 bg-transparent pb-3 font-serif text-lg text-navy placeholder:text-brown-muted/60 focus:border-navy focus:outline-none"
            />
            <div className="mt-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <input
                type="text"
                maxLength={48}
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Your name or batch (optional)"
                className="w-full sm:w-64 border-b border-brown-muted/35 bg-transparent pb-1.5 font-hand text-lg text-navy placeholder:text-brown-muted/60 focus:border-navy focus:outline-none"
              />
              <button
                type="submit"
                className="cursor-pointer self-end sm:self-auto bg-navy px-5 py-2 font-sans text-[10px] tracking-[0.24em] uppercase text-cream transition-opacity hover:opacity-90"
              >
                PIN NOTE
              </button>
            </div>
          </form>
        )}

        {/* Uneven physical pinboard layout */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-8 space-y-8">
          {notes.map((note, idx) => (
            <div
              key={note.id}
              className={`break-inside-avoid ${idx % 2 === 1 ? "sm:pt-4" : ""}`}
            >
              <MemoryNote
                message={note.message}
                author={note.author}
                context={note.context}
                shade={note.shade}
                edge={note.edge}
                tape={note.tape}
                rotationClass={note.rotationClass}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Scroll-to-unwrap closing letter inside The Wall */}
      <div className="relative z-10 mt-16 sm:mt-24 -mx-5 sm:-mx-10">
        <LeInviteOpening
          id="the-wall-letter"
          theme="dark"
          fontFamily="var(--font-cormorant), Georgia, serif"
        />
      </div>
    </section>
  );
}
