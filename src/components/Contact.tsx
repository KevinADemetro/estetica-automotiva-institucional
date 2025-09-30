"use client";

import { MapIcon } from "@heroicons/react/24/outline";
import AccentBar from "./AccentBar";
import InstagramIcon from "./icons/InstagramIcon";
import WhatsappIcon from "./icons/WhatsappIcon";
import Link from "next/link";
import { linkBaseWhatsapp, linkGoogleMaps, linkInstragram } from "@/data";

export default function Contact() {
  return (
    <section className="relative bg-gradient-to-b from-bg-300 to-bg-500 py-5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl text-text-primary">
            Entre em Contato
          </h2>
          <AccentBar />
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col space-y-8 text-center lg:text-left">
            <p className="text-base sm:text-lg md:text-xl text-text-secondary leading-relaxed max-w-xl mx-auto lg:mx-0">
              Estamos prontos para cuidar do seu veículo com a qualidade que ele merece.
              Fale conosco para tirar dúvidas, solicitar um orçamento ou agendar um
              atendimento. Nossa equipe terá prazer em ajudar você a dar mais brilho e
              proteção ao seu carro.
            </p>

            <div className="flex flex-col sm:flex-row sm:space-x-6 space-y-4 sm:space-y-0 justify-center lg:justify-start">
              <Link
                href={linkBaseWhatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center sm:justify-start gap-3 rounded-xl bg-gradient-to-r from-green-400 to-green-700 px-6 py-4 text-text-primary shadow-lg hover:shadow-xl transition"
              >
                <WhatsappIcon className="h-6 w-6" />
                <span className="font-medium text-lg">WhatsApp</span>
              </Link>

              <Link
                href={linkInstragram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center sm:justify-start gap-3 rounded-xl bg-gradient-to-r from-pink-500 to-purple-600 px-6 py-4 text-white shadow-lg hover:shadow-xl transition"
              >
                <InstagramIcon className="h-7 w-7" />
                <span className="font-medium text-lg">Instagram</span>
              </Link>

              <Link
                href={linkGoogleMaps}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center sm:justify-start gap-3 rounded-xl bg-accent px-6 py-4 text-white shadow-lg hover:shadow-xl transition"
              >
                <MapIcon className="h-7 w-7" />
                <span className="font-medium text-lg">Como chegar</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
