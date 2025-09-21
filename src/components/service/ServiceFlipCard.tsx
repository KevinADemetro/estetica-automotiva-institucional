"use client";
import { Service } from "@/data";
import { FlipCard } from "../FlipCard";
import ServiceCardPhoto from "./ServiceCardPhoto";

function ServiceFlipCard({ service }: { service: Service }) {
  return (
    <FlipCard
      width="90vw"
      height="135vw"
      className="mx-2 mb-10 rounded animate-flip-hint bg-bg-700 shadow-[0_8px_16px_0_rgba(0,0,0,0.6)]"
    >
      <FlipCard.Front>
        <div>
          <ServiceCardPhoto
            name={service.name}
            img={service.imgAntes}
            slug={service.slug}
            badge="Antes"
            whatsAppMessage={service.whatsAppMessage}
            showToolTip={true}
          />
        </div>
      </FlipCard.Front>
      <FlipCard.Back>
        <div>
          <ServiceCardPhoto
            name={service.name}
            img={service.imgDepois}
            slug={service.slug}
            badge="Depois"
            whatsAppMessage={service.whatsAppMessage}
          />
        </div>
      </FlipCard.Back>
    </FlipCard>
  );
}

export default ServiceFlipCard;
