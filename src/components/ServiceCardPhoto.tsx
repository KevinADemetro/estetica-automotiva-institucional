import CustomLink from "./CustomLink";
import { Service } from "@/data";

function ServiceCardPhoto({
  service,
  tooltip,
  badgeLabel,
  img,
}: {
  service: Service;
  tooltip?: string;
  badgeLabel: string;
  img: string;
}) {
  const { name, slug } = service;
  return (
    <>
      <div className="relative w-full">
        {tooltip && (
          <div className="absolute bottom-3 right-3 bg-black/60 text-white text-xs px-2 py-1 rounded-md">
            {tooltip}
          </div>
        )}
        <img src={img} alt="" className="w-full h-full object-cover" />
        <span className="absolute top-1 left-1 bg-accent text-text-primary text-xs px-2 py-1 rounded-full">
          {badgeLabel}
        </span>
      </div>
      <div className="p-3 flex flex-col justify-between bg-bg-primary gap-2">
        <h3 className="text-lg font-semibold text-text-primary">{name}</h3>
        <div className="flex gap-2">
          <CustomLink variant="secondary" href={`/servicos/${slug}`}>
            Saiba Mais
          </CustomLink>
          <CustomLink href="/">Agendar</CustomLink>
        </div>
      </div>
    </>
  );
}

export default ServiceCardPhoto;
