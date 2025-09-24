import AccentBar from "@/components/AccentBar";
import ServiceShowcase from "@/components/service/ServiceShowcase";
import { services } from "@/data";

export const metadata = {
  title: "Serviços",
  description:
    "Conheça todos os serviços da Luminare Auto em Tubarão-SC: polimento, higienização, vitrificação e muito mais.",
};

function page() {
  return (
    <section className="py-20 px-5">
      <h2 className="text-3xl sm:text-4xl md:text-5xl text-text-primary">
        Nossos Serviços
      </h2>
      <AccentBar />
      <div className="flex flex-col gap-10">
        {services.map((service, index) => (
          <ServiceShowcase
            service={service}
            key={service.slug}
            showToolTip={index === 0}
          />
        ))}
      </div>
    </section>
  );
}

export default page;
