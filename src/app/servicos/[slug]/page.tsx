import Section from "@/components/Section";
import { Section as SectionType, services } from "@/data";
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

  return (
    <div className="py-12 px-4 text-text-primary">
      <h1 className="text-3xl mb-5">{service.name}</h1>
      {service.sections.map((section: SectionType, i) => (
        <Section
          key={i}
          title={section.title}
          content={section.content}
          imagePath={section.imagePath}
          list={section.list}
        />
      ))}
    </div>
  );
}

export default page;
