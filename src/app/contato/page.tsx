import AccentBar from "@/components/AccentBar";
import Contact from "@/components/Contact";
import Image from "@/components/Image";

export const metadata = {
  title: "Contato",
};

function page() {
  return (
    <div className="pt-15 pb-10">
      <Contact />
      <div className="p-5 flex flex-col-reverse gap-3 sm:grid sm:grid-cols-2">
        <div className="w-full aspect-square">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d2728.6022187031326!2d8.706521!3d46.85152000000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zNDbCsDUxJzA1LjUiTiA4wrA0MicyMy41IkU!5e0!3m2!1spt-BR!2sbr!4v1758573242798!5m2!1spt-BR!2sbr"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full"
          />
        </div>
        <div>
          <h2>Nosso espaço</h2>
          <AccentBar />
          <Image path="/images/fachada" alt="Fachada da loja" />
        </div>
      </div>
    </div>
  );
}

export default page;
