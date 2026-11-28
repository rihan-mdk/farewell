import type { PhotoAspect, PhotoFrameStyle } from "@/components/scrapbook/ScrapbookPhoto";
import type { TapePosition } from "@/components/scrapbook/Tape";

export interface ChapterPhoto {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  frameCode: string;
  aspect: PhotoAspect;
  frameStyle: PhotoFrameStyle;
  tape: TapePosition | "none";
  tapeVariant?: "cream" | "kraft" | "frosted";
  rotationClass: string;
  placeholderHint: string;
}

export interface MemoryChapter {
  year: string;
  title: string;
  caption: string;
  layout: "asymmetric-hero" | "editorial-trio" | "cinematic-spread" | "quiet-duo";
  marginNote?: string;
  photos: ChapterPhoto[];
}

export const MEMORIES_INTRO = {
  label: "SECTION II",
  title: "Memories",
  subtitle: "Four years, told chapter by chapter — from 2023 to 2026.",
};

export const MEMORY_CHAPTERS: MemoryChapter[] = [
  {
    year: "2023",
    title: "THE BEGINNING",
    caption: "Strangers who didn't know how much they would mean to each other.",
    layout: "asymmetric-hero",
    marginNote: "First week · new classrooms, quiet introductions.",
    photos: [
      {
        id: "mem-2023-1",
        src: "/images/memories/2023/01.jpg",
        alt: "First days of 2023",
        caption: "Where it all quietly began",
        frameCode: "CH.I · 01",
        aspect: "landscape",
        frameStyle: "matte",
        tape: "top-left",
        tapeVariant: "cream",
        rotationClass: "md:-rotate-[1deg]",
        placeholderHint: "public/images/memories/2023/01.jpg",
      },
      {
        id: "mem-2023-2",
        src: "/images/memories/2023/02.jpg",
        alt: "Early campus moments",
        caption: "Still figuring out the corridors",
        frameCode: "CH.I · 02",
        aspect: "portrait",
        frameStyle: "torn-white",
        tape: "top-center",
        tapeVariant: "kraft",
        rotationClass: "md:rotate-[2deg]",
        placeholderHint: "public/images/memories/2023/02.jpg",
      },
    ],
  },
  {
    year: "2024",
    title: "FINDING OUR PEOPLE",
    caption:
      "Somewhere between classes, chaos, and conversations, friendships began.",
    layout: "editorial-trio",
    marginNote: "Lab hours, shared headphones, and inside jokes.",
    photos: [
      {
        id: "mem-2024-1",
        src: "/images/memories/2024/01.jpg",
        alt: "Between classes in 2024",
        caption: "Between the chaos and the calm",
        frameCode: "CH.II · 01",
        aspect: "tall",
        frameStyle: "raw",
        tape: "corners",
        tapeVariant: "cream",
        rotationClass: "md:-rotate-[0.8deg]",
        placeholderHint: "public/images/memories/2024/01.jpg",
      },
      {
        id: "mem-2024-2",
        src: "/images/memories/2024/02.jpg",
        alt: "Friends in the department",
        caption: "Our corner of the block",
        frameCode: "CH.II · 02",
        aspect: "landscape",
        frameStyle: "polaroid",
        tape: "none",
        rotationClass: "md:rotate-[1.8deg]",
        placeholderHint: "public/images/memories/2024/02.jpg",
      },
      {
        id: "mem-2024-3",
        src: "/images/memories/2024/03.jpg",
        alt: "Unplanned afternoon",
        caption: "No agenda, just good company",
        frameCode: "CH.II · 03",
        aspect: "square",
        frameStyle: "torn-white",
        tape: "top-right",
        tapeVariant: "kraft",
        rotationClass: "md:-rotate-[1.5deg]",
        placeholderHint: "public/images/memories/2024/03.jpg",
      },
    ],
  },
  {
    year: "2025",
    title: "THE MEMORIES WE MADE",
    caption: "The moments that became stories we still talk about.",
    layout: "cinematic-spread",
    marginNote: "The year every photo felt like it already belonged in an album.",
    photos: [
      {
        id: "mem-2025-1",
        src: "/images/memories/2025/01.jpg",
        alt: "A defining 2025 memory",
        caption: "The day none of us wanted to end.",
        frameCode: "CH.III · 01",
        aspect: "wide",
        frameStyle: "matte",
        tape: "corners",
        tapeVariant: "frosted",
        rotationClass: "",
        placeholderHint: "public/images/memories/2025/01.jpg",
      },
      {
        id: "mem-2025-2",
        src: "/images/memories/2025/02.jpg",
        alt: "Fest and department evenings",
        caption: "Lights, laughter, late evenings",
        frameCode: "CH.III · 02",
        aspect: "landscape",
        frameStyle: "polaroid",
        tape: "top-left",
        tapeVariant: "cream",
        rotationClass: "md:-rotate-[1.6deg]",
        placeholderHint: "public/images/memories/2025/02.jpg",
      },
      {
        id: "mem-2025-3",
        src: "/images/memories/2025/03.jpg",
        alt: "Juniors and seniors together",
        caption: "Stories we'll keep retelling",
        frameCode: "CH.III · 03",
        aspect: "landscape",
        frameStyle: "torn-white",
        tape: "top-center",
        tapeVariant: "kraft",
        rotationClass: "md:rotate-[1.4deg]",
        placeholderHint: "public/images/memories/2025/03.jpg",
      },
    ],
  },
  {
    year: "2026",
    title: "THE LAST CHAPTER",
    caption: "Not the end of the story. Just the end of this chapter.",
    layout: "quiet-duo",
    marginNote: "One last semester together before the corridors grow quieter.",
    photos: [
      {
        id: "mem-2026-1",
        src: "/images/memories/2026/01.jpg",
        alt: "Final year together",
        caption: "Holding onto the last few afternoons",
        frameCode: "CH.IV · 01",
        aspect: "portrait",
        frameStyle: "torn-white",
        tape: "top-center",
        tapeVariant: "cream",
        rotationClass: "md:-rotate-[1.2deg]",
        placeholderHint: "public/images/memories/2026/01.jpg",
      },
      {
        id: "mem-2026-2",
        src: "/images/memories/2026/02.jpg",
        alt: "Batch 2023–2026 final chapter",
        caption: "Until we cross paths again",
        frameCode: "CH.IV · 02",
        aspect: "landscape",
        frameStyle: "matte",
        tape: "corners",
        tapeVariant: "kraft",
        rotationClass: "md:rotate-[1deg]",
        placeholderHint: "public/images/memories/2026/02.jpg",
      },
    ],
  },
];
