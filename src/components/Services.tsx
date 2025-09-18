"use client";
import { services } from "@/data";
import LavacaoCarroIcon from "./icons/LavacaoCarroIcon";
import VolanteIcon from "./icons/VolanteIcon";
import PolimentoCarroIcon from "./icons/PolimentoCarroIcon";

function Services() {
  return (
    <section className="bg-bg-secondary py-12">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-text-primary mb-4">Nossos Serviços</h2>
        <p className="text-text-secondary mb-10">
          Soluções completas para cuidar do seu veículo com qualidade e segurança.
        </p>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <div className="rounded-xl bg-bg-primary p-6 shadow hover:shadow-md transition">
            <div className="flex justify-center mb-4">
              <LavacaoCarroIcon className="text-text-primary" size={50} />
            </div>
            <h3 className="text-xl text-text-primary font-semibold mb-2">
              Lavação Premium
            </h3>
            <p className="text-text-secondary text-sm">
              Limpeza completa com produtos de alta qualidade e secagem especial.
            </p>
          </div>
          <div className="rounded-xl bg-bg-primary p-6 shadow hover:shadow-md transition">
            <div className="flex justify-center mb-4">
              <PolimentoCarroIcon className="text-text-primary" size={50} />
            </div>
            <h3 className="text-xl text-text-primary font-semibold mb-2">
              Polimento de Pintura
            </h3>
            <p className="text-text-secondary text-sm">
              Realce o brilho original e remova micro riscos da pintura do seu carro.
            </p>
          </div>

          <div className="rounded-xl bg-bg-primary p-6 shadow hover:shadow-md transition">
            <div className="flex justify-center mb-4">
              <VolanteIcon className="text-text-primary" size={50} />
            </div>
            <h3 className="text-xl text-text-primary font-semibold mb-2">
              Higienização Interna
            </h3>
            <p className="text-text-secondary text-sm">
              Eliminação de ácaros e odores, deixando o interior limpo e saudável.
            </p>
          </div>
        </div>

        <div className="mt-10">
          <a href="/contato" className="rounded bg-accent px-6 py-3 text-text-primary">
            Solicite um orçamento
          </a>
        </div>
      </div>
    </section>
  );
}

export default Services;
