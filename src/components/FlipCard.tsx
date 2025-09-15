"use client";
import { createContext, FC, useState } from "react";
import ServiceCard from "./ServiceCard";

interface FlipCardContextType {
  flipped: boolean;
}

const FlipCardContext = createContext<FlipCardContextType | undefined>(undefined);

interface FlipCardProps {
  children: React.ReactNode;
}
interface FrontProps {
  children: React.ReactNode;
}

interface BackProps {
  children: React.ReactNode;
}
interface FlipCardComponent extends FC<FlipCardProps> {
  Front: FC<FrontProps>;
  Back: FC<BackProps>;
}

const FlipCard: FlipCardComponent = ({ children }: FlipCardProps) => {
  const [flipped, setFlipped] = useState(false);

  const handleClick = () => {
    setFlipped(!flipped);
  };
  return (
    <FlipCardContext.Provider value={{ flipped }}>
      <div>
        <div
          className={`card w-64 h-70 rounded-lg perspective-1000 ${
            flipped ? "rotate-y-180" : ""
          }`}
          onClick={handleClick}
        >
          {children}
        </div>
      </div>
    </FlipCardContext.Provider>
  );
};

const Front: FC<FrontProps> = ({ children }) => {
  return <div className="card-front">{children}</div>;
};

const Back: FC<BackProps> = ({ children }) => {
  return <div className="card-back">{children}</div>;
};

FlipCard.Front = Front;
FlipCard.Back = Back;

export { FlipCard };
