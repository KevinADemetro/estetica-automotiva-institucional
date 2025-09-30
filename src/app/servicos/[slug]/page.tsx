import Section from "@/components/Section";
import { getServiceIcon } from "@/components/service/ServiceCard";
import ServiceCarousel from "@/components/service/ServiceCarousel";
import { linkBaseWhatsapp, Section as SectionType, services } from "@/data";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  return {
    title: `Serviço - ${service?.name}`,
  };
}
async function page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();
  const { whatsAppMessage } = service;
  const linkWhatsapp = `${linkBaseWhatsapp}?text=${encodeURIComponent(whatsAppMessage)}`;

  return (
    <>
      <div className="py-15 px-4 text-text-primary">
        <h1 className="text-3xl mb-5">{service.name}</h1>
        <div className="sm:grid sm:grid-cols-2">
          {service.sections.map((section: SectionType, i) => (
            <Section
              key={i}
              title={section.title}
              content={section.content}
              imagesPaths={section.imagesPaths}
              list={section.list}
            />
          ))}
        </div>
      </div>

      <h2 className="text-text-primary mb-3 px-3">Confira também:</h2>
      <span className="sm:hidden">
        <ServiceCarousel />
      </span>
      <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:p-3 sm:gap-3">
        {services.map((service) => (
          <div
            key={service.slug}
            className="text-text-secondary flex bg-bg-300 p-5 rounded items-center gap-3"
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
      </div>
      <div className="flex justify-center">
        <Link
          href={linkWhatsapp}
          className="bg-accent text-text-primary rounded-full p-3 bottom-1 w-[90%] text-center fixed"
        >
          Agende já pelo WhatsApp
        </Link>
      </div>
    </>
  );
}

export default page;
