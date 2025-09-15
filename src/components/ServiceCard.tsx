import CustomLink from "./CustomLink";

function ServiceCard({
  serviceName,
  img,
  badgeLabel,
  tooltip,
}: {
  serviceName: string;
  img: string;
  badgeLabel: string;
  tooltip?: string;
}) {
  return (
    <div>
      <div className="relative w-full h-2/3">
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
      <div className="p-3 flex flex-col justify-between h-1/3">
        <h3 className="text-lg font-semibold text-text-primary">{serviceName}</h3>
        <div className="flex gap-2">
          <CustomLink variant="secondary" href="/servicos/">
            Saiba Mais
          </CustomLink>
          <CustomLink href="/">Agendar</CustomLink>
        </div>
      </div>
    </div>
  );
}

export default ServiceCard;
