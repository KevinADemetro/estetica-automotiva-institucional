"use client";

import React from "react";
import useEmblaCarousel from "embla-carousel-react";
import Autoplay from "embla-carousel-autoplay";
import { NextButton, PrevButton, usePrevNextButtons } from "./EmblaCarouselArrowButtons";
import { useAutoplay } from "./EmblaCarouselAutoplay";

const Carousel: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" }, [
    Autoplay({ delay: 1500 }),
  ]);

  const { onPrevButtonClick, onNextButtonClick } = usePrevNextButtons(emblaApi);
  const { onAutoplayButtonClick } = useAutoplay(emblaApi);

  return (
    <div ref={emblaRef} className="overflow-x-clip">
      <div className="flex">
        {React.Children.map(children, (child, index) => (
          <div className="mx-2" key={index}>
            {child}
          </div>
        ))}
      </div>
      <div className="py-5 px-2 flex flex-row-reverse gap-3">
        <NextButton onClick={() => onAutoplayButtonClick(onNextButtonClick)} />
        <PrevButton onClick={() => onAutoplayButtonClick(onPrevButtonClick)} />
      </div>
    </div>
  );
};

export default Carousel;
