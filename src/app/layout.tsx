import { Raleway, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/Header";
import Footer from "@/components/Footer";
import { marca } from "@/data";

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta-sans",
  subsets: ["latin"],
});

export const metadata = {
  title: {
    template: `%s | ${marca}`,
    default: `Estética Automotiva | ${marca}`,
  },

  description:
    "Luminare Auto – Estética automotiva em Tubarão-SC. Polimento, higienização e proteção para deixar seu carro impecável",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${raleway.variable} ${plusJakartaSans.variable} bg-bg-500 font-[family-name:var(--font-plus-jakarta-sans)]`}
      >
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
