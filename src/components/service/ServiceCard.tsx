import { Service } from "@/data";
import LavacaoCarroIcon from "../icons/LavacaoCarroIcon";
import PolimentoCarroIcon from "../icons/PolimentoCarroIcon";
import InteriorCarroIcon from "../icons/InteriorCarroIcon";
import MotorCarroIcon from "../icons/MotorCarroIcon";
import FarolCarroIcon from "../icons/FarolCarroIcon";
import VolanteIcon from "../icons/VolanteIcon";
import Link from "next/link";

function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="flex flex-col rounded-xl bg-bg-primary p-6 shadow hover:shadow-md transition">
      <div className="flex justify-center mb-4">{getServiceIcon(service.icon)}</div>
      <h3 className="text-xl text-text-primary font-semibold mb-2">{service.name}</h3>
      <p className="text-text-secondary text-sm">{service.description}</p>
      <Link
        className="text-accent border p-3 border-accent mt-5"
        href={`/servicos/${service.slug}`}
      >
        Saiba mais
      </Link>
    </div>
  );
}

export default ServiceCard;

export function getServiceIcon(icon: Service["icon"]) {
  switch (icon) {
    case "LavacaoCarroIcon":
      return <LavacaoCarroIcon size={60} className="text-white" />;
    case "PolimentoCarroIcon":
      return <PolimentoCarroIcon size={60} className="text-white" />;
    case "InteriorCarroIcon":
      return <InteriorCarroIcon size={60} className="text-white" />;
    case "MotorCarroIcon":
      return <MotorCarroIcon size={60} className="text-white" />;
    case "FarolCarroIcon":
      return <FarolCarroIcon size={60} className="text-white" />;
    case "VolanteIcon":
      return <VolanteIcon size={60} className="text-white" />;
    default:
      return null;
  }
}
