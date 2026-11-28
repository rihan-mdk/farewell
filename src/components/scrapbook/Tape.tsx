"use client";

import React from "react";

export type TapePosition = "top-center" | "top-left" | "top-right" | "corners";

interface TapeProps {
  position?: TapePosition;
  variant?: "cream" | "kraft" | "frosted";
  className?: string;
}

const variantClasses = {
  cream: "bg-[#EFE3CE]/80 border-[#D8C4AC]/40",
  kraft: "bg-[#CBB394]/75 border-[#8B7561]/30",
  frosted: "bg-[#FAF7F2]/65 border-[#D8C4AC]/35",
};

function TapeStrip({
  variant = "cream",
  className = "",
}: {
  variant?: "cream" | "kraft" | "frosted";
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute z-20 block h-5 w-16 border-x border-dashed shadow-[0_1px_3px_rgba(11,31,58,0.12)] backdrop-blur-[1px] ${variantClasses[variant]} ${className}`}
      style={{
        clipPath:
          "polygon(0% 8%, 4% 0%, 8% 10%, 92% 4%, 96% 12%, 100% 2%, 98% 92%, 94% 100%, 89% 90%, 10% 96%, 5% 88%, 0% 98%)",
      }}
    />
  );
}

export function Tape({
  position = "top-center",
  variant = "cream",
  className = "",
}: TapeProps) {
  if (position === "corners") {
    return (
      <>
        <TapeStrip
          variant={variant}
          className={`-top-2.5 -left-4 w-14 -rotate-[32deg] ${className}`}
        />
        <TapeStrip
          variant={variant}
          className={`-top-2.5 -right-4 w-14 rotate-[28deg] ${className}`}
        />
      </>
    );
  }

  if (position === "top-left") {
    return (
      <TapeStrip
        variant={variant}
        className={`-top-2.5 -left-3 w-14 -rotate-[26deg] ${className}`}
      />
    );
  }

  if (position === "top-right") {
    return (
      <TapeStrip
        variant={variant}
        className={`-top-2.5 -right-3 w-14 rotate-[24deg] ${className}`}
      />
    );
  }

  return (
    <TapeStrip
      variant={variant}
      className={`-top-2.5 left-1/2 -translate-x-1/2 -rotate-[1.5deg] ${className}`}
    />
  );
}
