import AccentBar from "@/components/AccentBar";
import ServiceFlipCard from "@/components/service/ServiceFlipCard";
import { services } from "@/data";

function page() {
  return (
    <section className="py-20 px-5">
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary">
        Nossos Serviços
      </h2>
      <AccentBar />
      <div className="flex flex-col items-center">
        {services.map((service) => (
          <ServiceFlipCard service={service} key={service.slug} />
        ))}
      </div>
    </section>
  );
}

export default page;
