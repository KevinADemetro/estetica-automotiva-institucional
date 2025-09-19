import { marca } from "@/data";
import Overlay from "./Overlay";
import SectionFade from "./SectionFade";

function Hero() {
  return (
    <div className="relative bg-[url('/hero.png')] bg-cover bg-center h-[70vh]">
      <Overlay />
      <div className="z-10 flex flex-col justify-center ml-5 h-full text-text-primary">
        <div className="animate-slide-fade-in w-[80vw]">
          <h1 className="text-4xl font-bold font-[family-name:var(--font-raleway)]">
            {marca}
          </h1>
          <p className="mt-4 text-lg opacity-80">
            Especialistas em estética automotiva premium
          </p>
        </div>
        <div className="z-10">
          <a
            href="#about"
            className="mt-6 px-6 py-3 bg-accent text-text-primary rounded-lg inline-block"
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
