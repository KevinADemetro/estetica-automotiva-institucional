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
};
export const services = [
  {
    name: "Lavação",
    slug: "lavacao",
  },
  {
    name: "Polimento de pintura",
    slug: "polimento-de-pintura",
  },
  {
    name: "Cristalização de pintura",
    slug: "cristalizacao-de-pintura",
  },
  {
    name: "Higienização interna",
    slug: "higienizacao-interna",
  },
  {
    name: "Hidratação de couro",
    slug: "hidratacao-de-couro",
  },
  {
    name: "Revitalização de plásticos",
    slug: "revitalizacao-de-plasticos",
  },
  {
    name: "Lavagem de motor",
    slug: "lavagem-de-motor",
  },
  {
    name: "Vitrificação de pintura",
    slug: "vitrificacao-de-pintura",
  },
  {
    name: "Enceramento automotivo",
    slug: "enceramento-automotivo",
  },
  {
    name: "Descontaminação de pintura",
    slug: "descontaminacao-de-pintura",
  },
];
