import Link from "next/link";
import InstagramIcon from "./icons/InstagramIcon";
import { linkBaseWhatsapp, linkInstragram, marca } from "@/data";
import WhatsappIcon from "./icons/WhatsappIcon";

export default function Footer() {
  return (
    <footer className="bg-bg-footer text-text-secondary">
      <div className="mx-auto max-w-screen-xl px-4 py-6 flex flex-col items-center space-y-4 text-sm">
        <span className="text-lg font-semibold">{marca}</span>

        <div className="flex space-x-6">
          <Link
            href={linkBaseWhatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
          >
            <WhatsappIcon className="h-6 w-6" />
          </Link>

          <Link
            href={linkInstragram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
          >
            <InstagramIcon className="h-7 w-7" />
          </Link>
        </div>
        <Link href="https://www.flaticon.com/" title="ícones" className="text-xs">
          Ícones disponíveis em Flaticon.com
        </Link>
        <p className="text-center text-xs">
          © {new Date().getFullYear()} {marca} — Todos os direitos reservados
        </p>
      </div>
    </footer>
  );
}
