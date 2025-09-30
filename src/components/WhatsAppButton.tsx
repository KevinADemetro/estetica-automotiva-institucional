import Link from "next/link";
import WhatsappIcon from "./icons/WhatsappIcon";
import { linkBaseWhatsapp } from "@/data";

function WhatsAppButton() {
  return (
    <Link
      href={linkBaseWhatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-4 right-4 z-50 flex items-center gap-3 bg-green-500 hover:bg-green-600 text-white font-semibold p-3 rounded-full shadow-lg transition-all"
    >
      <WhatsappIcon className="w-6 h-6" />
      <span className="sr-only">Entrar em contato pelo WhatsApp</span>
    </Link>
  );
}

export default WhatsAppButton;
