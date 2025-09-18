export type Testimonial = {
  message: string;
  clientName: string;
  photo: string;
};

export const testimonials = [
  {
    message: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    clientName: "Alice Johnson",
    photo: "/photos/photo1.jpg",
  },
  {
    message: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    clientName: "Bruno Smith",
    photo: "/photos/photo2.jpg",
  },
  {
    message: "Ut enim ad minim veniam, quis nostrud exercitation ullamco.",
    clientName: "Carla Martins",
    photo: "/photos/photo3.jpg",
  },
  {
    message: "Duis aute irure dolor in reprehenderit in voluptate velit esse.",
    clientName: "Daniel Costa",
    photo: "/photos/photo4.jpg",
  },
  {
    message: "Excepteur sint occaecat cupidatat non proident, sunt in culpa.",
    clientName: "Elena Rocha",
    photo: "/photos/photo5.jpg",
  },
  {
    message: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    clientName: "Fernando Lima",
    photo: "/photos/photo6.jpg",
  },
  {
    message: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    clientName: "Gabriela Souza",
    photo: "/photos/photo7.jpg",
  },
  {
    message: "Ut enim ad minim veniam, quis nostrud exercitation ullamco.",
    clientName: "Henrique Alves",
    photo: "/photos/photo8.jpg",
  },
  {
    message: "Duis aute irure dolor in reprehenderit in voluptate velit esse.",
    clientName: "Isabela Fernandes",
    photo: "/photos/photo9.jpg",
  },
  {
    message: "Excepteur sint occaecat cupidatat non proident, sunt in culpa.",
    clientName: "João Pedro",
    photo: "/photos/photo10.jpg",
  },
];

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
};

export const services = [
  {
    name: "Lavação",
    slug: "lavacao",
    description:
      "Lavagem completa da parte externa do veículo, removendo sujeiras e detritos.",
    icon: "LavacaoCarroIcon",
  },
  {
    name: "Polimento",
    slug: "polimento",
    description:
      "Polimento profissional para restaurar o brilho da pintura e eliminar micro-riscos.",
    icon: "PolimentoCarroIcon",
  },
  {
    name: "Higienização Interna",
    slug: "higienizacao-interna",
    description:
      "Limpeza profunda de bancos, carpetes e painel, eliminando ácaros e odores.",
    icon: "InteriorCarroIcon",
  },
  {
    name: "Polimento de Faróis",
    slug: "polimento-farois",
    description:
      "Restauração e polimento dos faróis para melhorar a iluminação e a estética.",
    icon: "FarolCarroIcon",
  },
  {
    name: "Higienização do Motor",
    slug: "higienizacao-motor",
    description:
      "Limpeza detalhada do compartimento do motor, garantindo melhor conservação.",
    icon: "MotorCarroIcon",
  },
] as const satisfies Service[];
