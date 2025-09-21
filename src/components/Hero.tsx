import { marca } from "@/data";
import Overlay from "./Overlay";
import SectionFade from "./SectionFade";

function Hero() {
  return (
    <div className="relative bg-[url('/images/hero-mobile.webp')] sm:bg-[url('/images/hero-sm.webp')] md:bg-[url('/images/hero-md.webp')] lg:bg-[url('/images/hero-lg.webp')] bg-cover bg-center h-[60vh] sm:h-[70vh] md:h-[80vh]">
      <Overlay />

      <div className="z-10 flex flex-col justify-center ml-4 sm:ml-6 md:ml-12 h-full text-text-primary">
        <div className="animate-slide-fade-in w-[90vw] sm:w-[80vw] md:w-[60vw] lg:w-[50vw]">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold font-[family-name:var(--font-raleway)] leading-snug">
            {marca}
          </h1>
          <p className="mt-3 sm:mt-4 text-base sm:text-lg md:text-xl opacity-80">
            Especialistas em estética automotiva premium
          </p>
        </div>

        <div className="z-10 mt-4 sm:mt-6">
          <a
            href="#about"
            className="px-5 sm:px-6 py-2 sm:py-3 bg-accent text-text-primary rounded-lg inline-block text-sm sm:text-base md:text-lg shadow-md hover:shadow-lg transition"
          >
            Saiba mais
          </a>
        </div>
      </div>

      <SectionFade />
    </div>
  );
}

export default Hero;
