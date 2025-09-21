import { faker } from "@faker-js/faker";

export type Testimonial = {
  message: string;
  clientName: string;
  photo: string;
};

export const testimonials: Testimonial[] = Array.from({ length: 10 }, () => ({
  message: faker.lorem.sentence(),
  clientName: faker.person.fullName(),
  photo: faker.image.avatar(),
}));

export type Service = {
  name: string;
  slug: string;
  description: string;
  icon:
    | "LavacaoCarroIcon"
    | "PolimentoCarroIcon"
    | "InteriorCarroIcon"
    | "MotorCarroIcon"
    | "FarolCarroIcon"
    | "VolanteIcon";
  imgAntes: string;
  imgDepois: string;
  whatsAppMessage: string;
};

export const services = [
  {
    name: "Lavação",
    slug: "lavacao",
    description:
      "Lavagem completa da parte externa do veículo, removendo sujeiras e detritos.",
    icon: "LavacaoCarroIcon",
    imgAntes: "/images/services/lavacao-antes",
    imgDepois: "/images/services/lavacao-depois",
    whatsAppMessage: "",
  },
  {
    name: "Polimento",
    slug: "polimento",
    description:
      "Polimento profissional para restaurar o brilho da pintura e eliminar micro-riscos.",
    icon: "PolimentoCarroIcon",
    imgAntes: "/images/services/polimento-antes",
    imgDepois: "/images/services/polimento-depois",
    whatsAppMessage: "",
  },
  {
    name: "Higienização Interna",
    slug: "higienizacao-interna",
    description:
      "Limpeza profunda de bancos, carpetes e painel, eliminando ácaros e odores.",
    icon: "InteriorCarroIcon",
    imgAntes: "/images/services/higienizacao-interna-antes",
    imgDepois: "/images/services/higienizacao-interna-depois",
    whatsAppMessage: "",
  },
  {
    name: "Polimento de Faróis",
    slug: "polimento-farois",
    description:
      "Restauração e polimento dos faróis para melhorar a iluminação e a estética.",
    icon: "FarolCarroIcon",
    imgAntes: "/images/services/polimento-farol-antes",
    imgDepois: "/images/services/polomento-farol-depois",
    whatsAppMessage: "",
  },
  {
    name: "Higienização do Motor",
    slug: "higienizacao-motor",
    description:
      "Limpeza detalhada do compartimento do motor, garantindo melhor conservação.",
    icon: "MotorCarroIcon",
    imgAntes: "/images/services/lavacao-motor-antes",
    imgDepois: "/images/services/lavacao-motor-depois",
    whatsAppMessage: "",
  },
] as const satisfies Service[];

export const linkBaseWhatsapp = "https://wa.me/5599999999999";
export const linkInstragram = "https://www.instagram.com/kevinademetro/";
export const linkGoogleMaps = "https://maps.app.goo.gl/7abNyzT7fc6qbWADA";
export const marca = "Luminare Auto";
