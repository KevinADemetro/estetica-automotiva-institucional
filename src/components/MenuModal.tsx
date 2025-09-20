"use client";
import { Bars3Icon } from "@heroicons/react/24/outline";
import { SideDrawer } from "./SideDrawer";
import Link from "next/link";

function MenuModal() {
  return (
    <SideDrawer>
      <SideDrawer.Open name="menu">
        <Bars3Icon className="size-6" />
      </SideDrawer.Open>
      <SideDrawer.Window name="menu" openPosition="top">
        <div className="bg-bg-primary p-5 h-full flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold text-text-primary">Menu</h2>
            <SideDrawer.Close />
          </div>
          <nav className="flex flex-col gap-6">
            <SideDrawer.Close>
              <Link
                href="/"
                className="text-lg text-text-primary hover:text-accent transition"
              >
                Home
              </Link>
            </SideDrawer.Close>
            <SideDrawer.Close>
              <Link
                href="/servicos"
                className="text-lg text-text-primary hover:text-accent transition"
              >
                Serviços
              </Link>
            </SideDrawer.Close>
            <SideDrawer.Close>
              <Link
                href="/contato"
                className="text-lg text-text-primary hover:text-accent transition"
              >
                Contato
              </Link>
            </SideDrawer.Close>
          </nav>
        </div>
      </SideDrawer.Window>
    </SideDrawer>
  );
}

export default MenuModal;
