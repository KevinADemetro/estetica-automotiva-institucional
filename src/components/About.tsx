import AccentBar from "./AccentBar";
import Image from "@/components/Image";

function About() {
  return (
    <section className="px-4 sm:px-6 md:px-12 py-12" id="about">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary">
        Sobre nós
      </h2>
      <AccentBar />

      <p className="text-text-secondary my-5 leading-relaxed text-base sm:text-lg md:text-xl max-w-3xl">
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sit distinctio eos ex
        placeat amet ea in vitae dicta assumenda? Nemo doloribus ea, facere commodi ex
        sapiente ipsam maiores inventore cupiditate?
      </p>

      <div className="mt-6 flex justify-center">
        <Image
          path="/images/about"
          alt="Equipe da Luminare Auto realizando serviço de estética automotiva"
          className="rounded-lg max-w-full h-auto shadow-lg"
        />
      </div>
    </section>
  );
}

export default About;
