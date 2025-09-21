"use client";
import { useState } from "react";
import { FlipCard } from "./FlipCard";
import Image from "./Image";

function ImageFlipCard({
  frontPath,
  frontAlt,
  frontBadge,
  backPath,
  backAlt,
  backBadge,
  showToolTip,
  toolTip,
}: {
  frontPath: string;
  frontAlt: string;
  frontBadge?: string;
  backPath: string;
  backAlt: string;
  backBadge?: string;
  showToolTip?: boolean;
  toolTip?: string | null;
}) {
  const [isToolTipVisible, setIsToolTipVisible] = useState(showToolTip);

  function handleClick() {
    if (showToolTip) {
      setTimeout(() => setIsToolTipVisible(false), 1000);
    }
  }
  return (
    <span onClick={handleClick}>
      <FlipCard width="90vw" height="90vw">
        <FlipCard.Front>
          <div>
            {frontBadge && (
              <span className="absolute bg-accent px-2 py-1 rounded-full text-text-primary top-2 left-2">
                {frontBadge}
              </span>
            )}
            <Image path={frontPath} alt={frontAlt} className="rounded" />
            {isToolTipVisible && (
              <span className="absolute text-xl bg-black/70 text-text-primary top-0 left-0 w-full h-full flex items-center justify-center">
                {toolTip}
              </span>
            )}
          </div>
        </FlipCard.Front>
        <FlipCard.Back>
          <div>
            {backBadge && (
              <span className="absolute bg-accent px-2 py-1 rounded-full text-text-primary top-2 left-2">
                {backBadge}
              </span>
            )}
            <Image path={backPath} alt={backAlt} className="rounded" />
          </div>
        </FlipCard.Back>
      </FlipCard>
    </span>
  );
}

export default ImageFlipCard;
