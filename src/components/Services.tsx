"use client";
import AccentBar from "./AccentBar";
import { FlipCard } from "./FlipCard";
import ServiceCard from "./ServiceCard";
function Services() {
  return (
    <section className="bg-bg-secondary">
      <h2>Nossos Serviços</h2>
      <AccentBar />
      <div className="flex justify-center">
        <FlipCard>
          <FlipCard.Front>
            <ServiceCard
              serviceName="Lavação"
              img="/antes.jpg"
              badgeLabel="Antes"
              tooltip="Clique para ver o depois"
            />
          </FlipCard.Front>
          <FlipCard.Back>
            <ServiceCard serviceName="Lavação" img="/depois.jpg" badgeLabel="Depois" />
          </FlipCard.Back>
        </FlipCard>
      </div>
    </section>
  );
}

export default Services;
