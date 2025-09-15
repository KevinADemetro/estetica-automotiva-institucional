"use client";
import { useState } from "react";

export default function FlipCard() {
  const [flipped, setFlipped] = useState(false);

  const handleClick = () => {
    setFlipped(!flipped);
  };

  return (
    <div>
      <div
        className={`card w-64 h-64 rounded-lg perspective-1000 ${
          flipped ? "rotate-y-180" : ""
        }`}
        onClick={handleClick}
      >
        <div className="card-front">
          <div className="relative w-full h-2/3">
            <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded-md">
              Clique para ver o depois
            </div>
            <img src="/antes.jpg" alt="" className="w-full h-full object-cover" />
            <span className="absolute top-1 left-1 bg-accent text-text-primary text-xs px-2 py-1 rounded-full">
              Antes
            </span>
          </div>
          <div className="p-3">
            <h3 className="text-lg font-semibold text-text-primary">Lavação</h3>
          </div>
        </div>

        <div className="card-back">
          <div className="relative w-full h-2/3">
            <img src="/depois.jpg" alt="" className="w-full h-full object-cover" />
            <span className="absolute top-1 left-1 bg-accent text-text-primary text-xs px-2 py-1 rounded-full">
              Depois
            </span>
          </div>
          <div className="p-3">
            <h3 className="text-lg font-semibold text-text-primary">Lavação</h3>
          </div>
        </div>
      </div>
    </div>
  );
}
