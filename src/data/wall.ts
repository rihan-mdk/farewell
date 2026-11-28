import type { NoteEdgeStyle, NotePaperShade } from "@/components/scrapbook/MemoryNote";
import type { TapePosition } from "@/components/scrapbook/Tape";

export interface WallNote {
  id: string;
  message: string;
  author: string;
  context?: string;
  shade: NotePaperShade;
  edge: NoteEdgeStyle;
  tape: TapePosition | "none";
  rotationClass: string;
}

export const WALL_INTRO = {
  label: "SECTION III",
  title: "The Wall",
  subtitle:
    "Little letters, torn notes, and quiet thank-yous left behind by your juniors.",
};

export const INITIAL_WALL_NOTES: WallNote[] = [
  {
    id: "note-1",
    message:
      "You might not remember every conversation we had, but we'll remember how you made us feel.",
    author: "— Your Juniors",
    context: "AIML",
    shade: "cream",
    edge: "torn-a",
    tape: "top-center",
    rotationClass: "md:-rotate-[1.5deg]",
  },
  {
    id: "note-2",
    message:
      "Thank you for making this department feel a little less intimidating and a lot more like home.",
    author: "— From the juniors who looked up to you",
    context: "BATCH 24—27",
    shade: "offwhite",
    edge: "folded",
    tape: "top-left",
    rotationClass: "md:rotate-[1.2deg]",
  },
  {
    id: "note-3",
    message:
      "We hope life gives you the same happiness that you unknowingly gave us.",
    author: "— With gratitude",
    context: "AIML DEPT",
    shade: "warm",
    edge: "torn-b",
    tape: "corners",
    rotationClass: "md:rotate-[0.8deg]",
  },
  {
    id: "note-4",
    message:
      "Some people leave quietly, but the memories they leave behind stay loud.",
    author: "— Always cheering for you",
    context: "YIT",
    shade: "antique",
    edge: "torn-a",
    tape: "top-right",
    rotationClass: "md:-rotate-[1.8deg]",
  },
  {
    id: "note-5",
    message:
      "Thank you for every patient explanation before exams, every shared laugh in the hallway, and every time you had our backs.",
    author: "— Your 3rd Year Juniors",
    context: "2023—2026",
    shade: "cream",
    edge: "clean",
    tape: "top-center",
    rotationClass: "md:rotate-[1.4deg]",
  },
  {
    id: "note-6",
    message:
      "The corridors will feel a little quieter without you, but your kindness stays in every corner of this department.",
    author: "— Juniors of AIML",
    context: "WITH LOVE",
    shade: "offwhite",
    edge: "torn-b",
    tape: "top-left",
    rotationClass: "md:-rotate-[0.9deg]",
  },
];
