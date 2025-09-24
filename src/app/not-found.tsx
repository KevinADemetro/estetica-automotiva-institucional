// app/not-found.tsx (Next.js App Router)
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex flex-col items-center justify-center min-h-screen bg-bg-500 text-text-primary px-5 text-center">
      <h1 className="text-8xl font-bold text-accent mb-4">404</h1>

      <h2 className="text-3xl sm:text-4xl font-semibold mb-6">Página não encontrada</h2>

      <p className="text-text-secondary max-w-md mb-8">
        O link que você tentou acessar não existe ou foi removido. Verifique o endereço ou
        volte para a página inicial.
      </p>

      <Link
        href="/"
        className="px-6 py-3 rounded-lg bg-accent text-text-secondary font-medium hover:bg-accent/90 transition-colors"
      >
        Voltar para a Home
      </Link>
    </section>
  );
}
