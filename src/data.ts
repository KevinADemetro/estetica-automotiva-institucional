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
  images: object;
  whatsAppMessage: string;
};

export const services = [
  {
    name: "Lavação",
    slug: "lavacao",
    description:
      "Lavagem completa da parte externa do veículo, removendo sujeiras e detritos.",
    icon: "LavacaoCarroIcon",
    images: {
      antes: { mobile: "", sm: "", md: "", lg: "" },
      depois: { mobile: "", sm: "", md: "", lg: "" },
    },
    whatsAppMessage: "",
  },
  {
    name: "Polimento",
    slug: "polimento",
    description:
      "Polimento profissional para restaurar o brilho da pintura e eliminar micro-riscos.",
    icon: "PolimentoCarroIcon",
    images: {
      antes: { mobile: "", sm: "", md: "", lg: "" },
      depois: { mobile: "", sm: "", md: "", lg: "" },
    },
    whatsAppMessage: "",
  },
  {
    name: "Higienização Interna",
    slug: "higienizacao-interna",
    description:
      "Limpeza profunda de bancos, carpetes e painel, eliminando ácaros e odores.",
    icon: "InteriorCarroIcon",
    images: {
      antes: { mobile: "", sm: "", md: "", lg: "" },
      depois: { mobile: "", sm: "", md: "", lg: "" },
    },
    whatsAppMessage: "",
  },
  {
    name: "Polimento de Faróis",
    slug: "polimento-farois",
    description:
      "Restauração e polimento dos faróis para melhorar a iluminação e a estética.",
    icon: "FarolCarroIcon",
    images: {
      antes: { mobile: "", sm: "", md: "", lg: "" },
      depois: { mobile: "", sm: "", md: "", lg: "" },
    },
    whatsAppMessage: "",
  },
  {
    name: "Higienização do Motor",
    slug: "higienizacao-motor",
    description:
      "Limpeza detalhada do compartimento do motor, garantindo melhor conservação.",
    icon: "MotorCarroIcon",
    images: {
      antes: { mobile: "", sm: "", md: "", lg: "" },
      depois: { mobile: "", sm: "", md: "", lg: "" },
    },
    whatsAppMessage: "",
  },
] as const satisfies Service[];

export const linkBaseWhatsapp = "https://wa.me/5599999999999";
export const linkInstragram = "https://www.instagram.com/kevinademetro/";
export const linkGoogleMaps = "https://maps.app.goo.gl/7abNyzT7fc6qbWADA";
export const marca = "Luminare Auto";
