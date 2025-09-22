import Link from "next/link";
import ImageFlipCard from "../ImageFlipCard";
import { linkBaseWhatsapp, Service } from "@/data";
import Image from "../Image";

function ServiceShowcase({
  service,
  showToolTip,
}: {
  service: Service;
  showToolTip?: boolean;
}) {
  const { slug, name, description, imgAntes, imgDepois, whatsAppMessage } = service;
  const linkWhatsapp = `${linkBaseWhatsapp}?text=${encodeURIComponent(whatsAppMessage)}`;

  return (
    <div>
      <h2>{name}</h2>
      <p className="leading-relaxed text-text-primary">{description}</p>
      <div className="py-3">
        <div className="hidden sm:flex sm:gap-3">
          <Image path={imgAntes} alt="" className="w-[70vh]" />
          <Image path={imgDepois} alt="" className="w-[70vh]" />
        </div>
        <div className="sm:hidden block">
          <ImageFlipCard
            frontPath={imgAntes}
            frontAlt={name}
            frontBadge="Antes"
            backPath={imgDepois}
            backAlt={name}
            backBadge="Depois"
            showToolTip={showToolTip}
            toolTip={showToolTip ? "Clique para ver o depois" : null}
          />
        </div>
      </div>
      <div className="flex gap-3 items-center">
        <Link
          href={`/servicos/${slug}`}
          className="border border-accent text-accent p-3 rounded"
        >
          Saiba mais
        </Link>
        <Link href={linkWhatsapp} className="bg-accent text-text-primary rounded p-3">
          Agendar
        </Link>
      </div>
    </div>
  );
}

export default ServiceShowcase;
