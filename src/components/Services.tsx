"use client";
import { useState } from "react";
import { services } from "@/data";
import ServiceCard from "./ServiceCard";
import AccentBar from "./AccentBar";

export default function Services() {
  const [visibleCount, setVisibleCount] = useState(3);

  const handleShowMore = () => {
    setVisibleCount((prev) => Math.min(prev + 3, services.length));
  };

  const visibleServices = services.slice(0, visibleCount);

  return (
    <section className="bg-bg-secondary py-12">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-text-primary">Nossos Serviços</h2>
        <AccentBar />
        <p className="text-text-secondary mb-10 leading-relaxed">
          Soluções completas para cuidar do seu veículo com qualidade e segurança.
        </p>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 text-center">
          {visibleServices.map((service) => (
            <ServiceCard service={service} key={service.slug} />
          ))}
        </div>

        {visibleCount < services.length && (
          <div className="mt-10 text-center">
            <button
              onClick={handleShowMore}
              className="rounded bg-accent px-6 py-3 text-text-primary hover:bg-accent/80 transition"
            >
              Ver mais
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
