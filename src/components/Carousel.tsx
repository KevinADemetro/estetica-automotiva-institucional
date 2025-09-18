"use client";

import React from "react";
import useEmblaCarousel from "embla-carousel-react";

const Carousel: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [emblaRef] = useEmblaCarousel({ loop: true, align: "center" });

  return (
    <div ref={emblaRef} className="overflow-x-clip">
      <div className="flex">
        {React.Children.map(children, (child, index) => (
          <div className="mx-2" key={index}>
            {child}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Carousel;
