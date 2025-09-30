import { services } from "@/data";
import Carousel from "../emblaCarousel/Carousel";
import Link from "next/link";
import { getServiceIcon } from "./ServiceCard";
function ServiceCarousel() {
  return (
    <div className="p-5">
      <Carousel>
        {services.map((service) => (
          <div
            key={service.slug}
            className="text-text-secondary w-[85vw] bg-bg-300 p-5 rounded flex items-center gap-3"
          >
            {getServiceIcon(service.icon)}
            <div className="flex flex-col gap-1 w-full">
              <h4>{service.name}</h4>
              <Link
                href={`/servicos/${service.slug}`}
                className="text-accent border border-accent p-1 text-center"
              >
                Saiba mais
              </Link>
            </div>
          </div>
        ))}
      </Carousel>
    </div>
  );
}

export default ServiceCarousel;
