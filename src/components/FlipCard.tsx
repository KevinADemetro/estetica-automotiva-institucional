"use client";

import { cloneElement, isValidElement, ReactElement, ReactNode, useState } from "react";

const FlipCard = function FlipCard({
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
};

const Front = function Front({
  children,
}: {
  children: ReactElement<{ className?: string }>;
}) {
  if (!isValidElement(children)) {
    return <>{children}</>;
  }

  return cloneElement(children as ReactElement<{ className?: string }>, {
    className: `${
      children.props.className ?? ""
    } absolute w-full h-full backface-hidden flex justify-center items-center`,
  });
};

const Back = function Back({
  children,
}: {
  children: ReactElement<{ className?: string }>;
}) {
  if (!isValidElement(children)) {
    return <>{children}</>;
  }

  return cloneElement(children as ReactElement<{ className?: string }>, {
    className: `${
      children.props.className ?? ""
    } absolute w-full h-full backface-hidden flex justify-center items-center rotate-y-180`,
  });
};

FlipCard.Front = Front;
FlipCard.Back = Back;

export { FlipCard };
