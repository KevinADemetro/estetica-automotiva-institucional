import AccentBar from "./AccentBar";
import Image from "@/components/Image";

function About() {
  return (
    <section className="px-4 sm:px-6 md:px-12 py-12" id="about">
      <h2 className="text-3xl sm:text-4xl md:text-5xl text-text-primary">Sobre nós</h2>
      <AccentBar />

      <p className="text-text-secondary my-5 leading-relaxed text-base sm:text-lg md:text-xl max-w-3xl">
        Na <strong>Luminare Auto</strong>, acreditamos que cada veículo merece um cuidado
        especial. Nosso compromisso é unir tecnologia, experiência e atenção aos detalhes
        para oferecer serviços de estética automotiva que valorizam a beleza e a proteção
        do seu carro. Mais do que aparência, buscamos entregar qualidade, confiança e a
        sensação de dirigir um veículo sempre renovado.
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
