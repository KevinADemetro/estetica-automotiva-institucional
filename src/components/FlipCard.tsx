"use client";

import { useState } from "react";

function FlipCard({
  children,
  className = "",
  width,
  height,
}: {
  children: React.ReactNode;
  className?: string;
  width: string;
  height: string;
}) {
  const [isFlipped, setIsFlipped] = useState(false);
  return (
    <div
      style={{
        perspective: "1000px",
        width,
        height,
      }}
      className={`cursor-pointer transition-transform duration-1000 [transform-style:preserve-3d] shadow-[0_8px_16px_0_rgba(0,0,0,0.6)] ${
        isFlipped ? "rotate-y-180" : ""
      } ${className}`}
      onClick={() => setIsFlipped(!isFlipped)}
    >
      {children}
    </div>
  );
}

export default FlipCard;
