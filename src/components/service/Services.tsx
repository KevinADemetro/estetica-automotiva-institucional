"use client";
import { useState } from "react";
import { services } from "@/data";
import ServiceCard from "./ServiceCard";
import AccentBar from "../AccentBar";

export default function Services() {
  const [visibleCount, setVisibleCount] = useState(3);

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + 3, services.length));
  };

  const visibleServices = services.slice(0, visibleCount);

  return (
    <section className="bg-bg-secondary py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-text-primary">
          Nossos Serviços
        </h2>

        <AccentBar />

        <p className="text-text-secondary mb-12 leading-relaxed text-base sm:text-lg md:text-xl max-w-3xl mx-auto">
          Soluções completas para cuidar do seu veículo com qualidade e segurança.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 text-center">
          {visibleServices.map((service) => (
            <ServiceCard service={service} key={service.slug} />
          ))}
        </div>

        {visibleCount < services.length && (
          <div className="mt-10">
            <button
              onClick={handleShowMore}
              className="inline-block rounded bg-accent px-8 py-3 text-lg font-semibold text-text-primary shadow-lg hover:bg-accent/80 hover:shadow-xl transition"
            >
              Ver mais
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
