import AccentBar from "./AccentBar";

function About() {
  return (
    <section className="px-5 py-12" id="about">
      <h2>Sobre nós</h2>
      <AccentBar />
      <p className="text-text-secondary my-5 leading-relaxed">
        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Sit distinctio eos ex
        placeat amet ea in vitae dicta assumenda? Nemo doloribus ea, facere commodi ex
        sapiente ipsam maiores inventore cupiditate?
      </p>
      <img
        src="/about.png"
        alt="Equipe da Luminare Auto realizando serviço de estética automotiva"
        className="rounded"
      />
    </section>
  );
}

export default About;
