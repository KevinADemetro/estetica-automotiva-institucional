"use client";
import { useState } from "react";

export default function FlipCard() {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="perspective-1000">
      <div
        className={`card h-[80vh] w-[90vw] ${flipped ? "rotate-y-180" : ""}`}
        onClick={() => setFlipped(!flipped)}
      >
        <div className="bg-red-500 card-front">Antes</div>

        <div className="bg-blue-500 card-back">Depois</div>
      </div>
    </div>
  );
}
