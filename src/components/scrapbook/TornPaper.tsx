import React from "react";

interface TornPaperProps {
  children: React.ReactNode;
  edge?: "a" | "b" | "bottom";
  shade?: "cream" | "warm" | "offwhite" | "antique";
  className?: string;
}

const shadeMap = {
  cream: "bg-cream text-navy",
  warm: "bg-paper-warm text-navy",
  offwhite: "bg-offwhite text-navy",
  antique: "bg-beige-antique/90 text-navy",
};

const edgeMap = {
  a: "torn-edge-a",
  b: "torn-edge-b",
  bottom: "torn-bottom-edge",
};

export function TornPaper({
  children,
  edge = "a",
  shade = "cream",
  className = "",
}: TornPaperProps) {
  return (
    <div className={`shadow-scrapbook ${className}`}>
      <div
        className={`paper-texture relative ${shadeMap[shade]} ${edgeMap[edge]}`}
      >
        {children}
      </div>
    </div>
  );
}
