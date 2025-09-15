"use client";
import AccentBar from "./AccentBar";
import Carousel from "./Carousel";
import { FlipCard } from "./FlipCard";
import ServiceCard from "./ServiceCard";

function Services() {
  return (
    <section className="bg-bg-secondary">
      <div className="px-5">
        <h2>Nossos Serviços</h2>
        <AccentBar />
      </div>
      <Carousel>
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
      </Carousel>
    </section>
  );
}

export default Services;
