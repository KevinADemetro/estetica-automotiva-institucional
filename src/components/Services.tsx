import AccentBar from "./AccentBar";
import FlipCard from "./FlipCard";
function Services() {
  return (
    <section className="bg-bg-secondary">
      <h2>Nossos Serviços</h2>
      <AccentBar />
      <div className="perspective-dramatic flex justify-center">
        <FlipCard />
      </div>
    </section>
  );
}

export default Services;
