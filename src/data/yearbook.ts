import type { PhotoAspect, PhotoFrameStyle } from "@/components/scrapbook/ScrapbookPhoto";
import type { TapePosition } from "@/components/scrapbook/Tape";

export interface YearbookPhotoItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
  frameCode: string;
  category: string;
  aspect: PhotoAspect;
  frameStyle: PhotoFrameStyle;
  tape: TapePosition | "none";
  tapeVariant?: "cream" | "kraft" | "frosted";
  rotationClass: string;
  placeholderHint: string;
}

export const YEARBOOK_INTRO = {
  label: "SECTION I",
  title: "The YearBook",
  subtitle:
    "Pages gathered by hand — the faces, the quiet corners, and the people who turned an ordinary department into home.",
};

export const YEARBOOK_SPREADS: {
  category: string;
  note: string;
  photos: YearbookPhotoItem[];
}[] = [
  {
    category: "The Faces We'll Remember",
    note: "Always the loudest laugh in the corridor, and the first to help when it mattered.",
    photos: [
      {
        id: "yb-01",
        src: "/images/yearbook/faces-hero.jpg",
        alt: "Batch 2023–2026 together",
        caption: "The faces that made every ordinary day feel worth remembering.",
        frameCode: "YB · 01",
        category: "The Faces We'll Remember",
        aspect: "landscape",
        frameStyle: "torn-white",
        tape: "corners",
        tapeVariant: "cream",
        rotationClass: "md:-rotate-[1.2deg]",
        placeholderHint: "public/images/yearbook/faces-hero.jpg",
      },
      {
        id: "yb-02",
        src: "/images/yearbook/faces-02.jpg",
        alt: "Candid laughter between lectures",
        caption: "Caught mid-laugh",
        frameCode: "YB · 02",
        category: "The Faces We'll Remember",
        aspect: "portrait",
        frameStyle: "polaroid",
        tape: "top-center",
        tapeVariant: "kraft",
        rotationClass: "md:rotate-[2deg]",
        placeholderHint: "public/images/yearbook/faces-02.jpg",
      },
      {
        id: "yb-03",
        src: "/images/yearbook/faces-03.jpg",
        alt: "After-class group frame",
        caption: "Right outside the AIML block",
        frameCode: "YB · 03",
        category: "The Faces We'll Remember",
        aspect: "square",
        frameStyle: "matte",
        tape: "top-right",
        tapeVariant: "frosted",
        rotationClass: "md:-rotate-[0.8deg]",
        placeholderHint: "public/images/yearbook/faces-03.jpg",
      },
    ],
  },
  {
    category: "The Little Things",
    note: "Borrowed notes, late-afternoon tea, and conversations that started as five minutes and lasted two hours.",
    photos: [
      {
        id: "yb-04",
        src: "/images/yearbook/little-01.jpg",
        alt: "Notes, sketches, and lab tables",
        caption: "Where half our best conversations happened.",
        frameCode: "YB · 04",
        category: "The Little Things",
        aspect: "portrait",
        frameStyle: "torn-white",
        tape: "top-left",
        tapeVariant: "cream",
        rotationClass: "md:-rotate-[1.8deg]",
        placeholderHint: "public/images/yearbook/little-01.jpg",
      },
      {
        id: "yb-05",
        src: "/images/yearbook/little-02.jpg",
        alt: "Evening light on campus steps",
        caption: "The 4:30 PM walk out of campus",
        frameCode: "YB · 05",
        category: "The Little Things",
        aspect: "wide",
        frameStyle: "raw",
        tape: "corners",
        tapeVariant: "kraft",
        rotationClass: "md:rotate-[1deg]",
        placeholderHint: "public/images/yearbook/little-02.jpg",
      },
    ],
  },
  {
    category: "The Moments That Made Us & The People Who Made It Special",
    note: "You guided us without ever making us feel small. That is something we will carry forward.",
    photos: [
      {
        id: "yb-06",
        src: "/images/yearbook/moments-01.jpg",
        alt: "Department celebration",
        caption: "Moments that turned into stories we still retell.",
        frameCode: "YB · 06",
        category: "The Moments That Made Us",
        aspect: "landscape",
        frameStyle: "matte",
        tape: "top-center",
        tapeVariant: "cream",
        rotationClass: "md:rotate-[1.4deg]",
        placeholderHint: "public/images/yearbook/moments-01.jpg",
      },
      {
        id: "yb-07",
        src: "/images/yearbook/special-01.jpg",
        alt: "Seniors and juniors together",
        caption: "The people who made it special",
        frameCode: "YB · 07",
        category: "The People Who Made It Special",
        aspect: "portrait",
        frameStyle: "polaroid",
        tape: "none",
        rotationClass: "md:-rotate-[2.2deg]",
        placeholderHint: "public/images/yearbook/special-01.jpg",
      },
      {
        id: "yb-08",
        src: "/images/yearbook/special-02.jpg",
        alt: "One more frame before heading home",
        caption: "Always one more photo before leaving",
        frameCode: "YB · 08",
        category: "The People Who Made It Special",
        aspect: "square",
        frameStyle: "torn-white",
        tape: "top-right",
        tapeVariant: "kraft",
        rotationClass: "md:rotate-[0.8deg]",
        placeholderHint: "public/images/yearbook/special-02.jpg",
      },
    ],
  },
];
