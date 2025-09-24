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

export type Section = {
  title?: string;
  content?: string;
  imagesPaths?: string[];
  list?: string[];
};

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
  sections: Section[];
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
    whatsAppMessage: "Olá! Gostaria de agendar uma lavação completa para meu veículo.",
    sections: [
      {
        title: "Por que escolher nossa lavação",
        content:
          "Usamos produtos de alta qualidade e técnicas que não danificam a pintura.",
      },
      {
        title: "Benefícios",
        list: ["Remove sujeira e detritos", "Secagem rápida", "Protege a pintura"],
      },
      {
        title: "Antes e Depois",
        imagesPaths: [
          "/images/services/lavacao-antes",
          "/images/services/lavacao-depois",
        ],
      },
    ],
  },
  {
    name: "Polimento",
    slug: "polimento",
    description:
      "Polimento profissional para restaurar o brilho da pintura e eliminar micro-riscos.",
    icon: "PolimentoCarroIcon",
    imgAntes: "/images/services/polimento-antes",
    imgDepois: "/images/services/polimento-depois",
    whatsAppMessage:
      "Olá! Tenho interesse no polimento para restaurar o brilho da pintura do meu carro.",
    sections: [
      {
        title: "O que é polimento",
        content: "Polimento remove micro-riscos e devolve o brilho original da pintura.",
      },
      {
        title: "Vantagens do serviço",
        list: ["Brilho intenso", "Proteção da pintura", "Acabamento profissional"],
      },
    ],
  },
  {
    name: "Higienização Interna",
    slug: "higienizacao-interna",
    description:
      "Limpeza profunda de bancos, carpetes e painel, eliminando ácaros e odores.",
    icon: "InteriorCarroIcon",
    imgAntes: "/images/services/higienizacao-interna-antes",
    imgDepois: "/images/services/higienizacao-interna-depois",
    whatsAppMessage:
      "Olá! Quero mais informações e um orçamento para higienização interna do meu veículo.",
    sections: [
      {
        title: "Procedimento",
        content:
          "Aspiramos e lavamos profundamente bancos, carpetes e painel, usando produtos seguros.",
      },
      {
        title: "Benefícios",
        list: ["Elimina odores", "Remove ácaros", "Ambiente mais saudável"],
      },
    ],
  },
  {
    name: "Polimento de Faróis",
    slug: "polimento-farois",
    description:
      "Restauração e polimento dos faróis para melhorar a iluminação e a estética.",
    icon: "FarolCarroIcon",
    imgAntes: "/images/services/polimento-farol-antes",
    imgDepois: "/images/services/polomento-farol-depois",
    whatsAppMessage:
      "Olá! Gostaria de fazer o polimento dos faróis para melhorar a iluminação do meu carro.",
    sections: [
      {
        title: "Como funciona",
        content:
          "Polimos os faróis removendo oxidação e riscos, deixando-os transparentes novamente.",
      },
      {
        title: "Benefícios",
        list: ["Melhora a iluminação", "Aumenta segurança", "Estética renovada"],
      },
    ],
  },
  {
    name: "Higienização do Motor",
    slug: "higienizacao-motor",
    description:
      "Limpeza detalhada do compartimento do motor, garantindo melhor conservação.",
    icon: "MotorCarroIcon",
    imgAntes: "/images/services/lavacao-motor-antes",
    imgDepois: "/images/services/lavacao-motor-depois",
    whatsAppMessage:
      "Olá! Gostaria de solicitar um orçamento para higienização do motor do meu veículo.",
    sections: [
      {
        title: "Procedimento",
        content:
          "Removemos sujeira, óleo e resíduos do motor sem danificar componentes sensíveis.",
      },
      {
        title: "Benefícios",
        list: [
          "Maior durabilidade do motor",
          "Melhora na performance",
          "Visual limpo e profissional",
        ],
      },
    ],
  },
] as const satisfies Service[];

export const linkBaseWhatsapp = "https://wa.me/5548991079877";
export const linkInstragram = "https://www.instagram.com/kevinademetro/";
export const linkGoogleMaps = "https://maps.app.goo.gl/7abNyzT7fc6qbWADA";
export const marca = "Luminare Auto";
