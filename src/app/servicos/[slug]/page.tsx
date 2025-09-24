import Section from "@/components/Section";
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
      <div className="py-12 px-4 text-text-primary">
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
      <div className="flex justify-center">
        <Link
          href={linkWhatsapp}
          className="bg-accent text-text-primary rounded-full p-3 bottom-1 w-[90%] text-center fixed"
        >
          Agende já pelo WhatsApp{" "}
        </Link>
      </div>
    </>
  );
}

export default page;
