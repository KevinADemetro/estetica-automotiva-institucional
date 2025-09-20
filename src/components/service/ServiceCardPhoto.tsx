import { linkBaseWhatsapp } from "@/data";
import Link from "next/link";

function ServiceCardPhoto({
  name,
  img,
  slug,
  badge,
  whatsAppMessage = "",
  showToolTip = false,
}: {
  name: string;
  img: string;
  slug: string;
  badge: string;
  whatsAppMessage?: string;
  showToolTip?: boolean;
}) {
  const linkWhatsapp = `${linkBaseWhatsapp}?text=${encodeURIComponent(whatsAppMessage)}`;

  return (
    <div className="w-full h-full rounded">
      <div className=" relative w-full h-2/3">
        <span className="absolute bg-accent px-2 py-1 rounded-full text-text-primary m-2">
          {badge}
        </span>
        <img
          src="/about.png"
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover rounded-t"
        />
        {showToolTip && (
          <span className="absolute text-xs bottom-0 right-0 bg-black/70 px-2 py-1 rounded-full text-text-primary/70 m-2">
            Clique para ver o depois
          </span>
        )}
      </div>
      <div className="p-5 flex flex-col justify-around h-1/3">
        <h2 className="truncate">{name}</h2>
        <div className="flex gap-3 items-center">
          <Link
            href={`/servicos/${slug}`}
            className="border border-accent text-accent p-3 rounded"
          >
            Saber mais
          </Link>
          <Link href={linkWhatsapp} className="bg-accent text-text-primary rounded p-3">
            Agendar
          </Link>
        </div>
      </div>
    </div>
  );
}

export default ServiceCardPhoto;
