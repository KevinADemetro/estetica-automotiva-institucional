import Link from "next/link";
import MenuModal from "./MenuModal";
import LogoIcon from "./icons/LogoIcon";

export function Header() {
  return (
    <header className="bg-bg-500/80 flex flex-col p-3 gap-2 fixed top-0 left-0 right-0 z-50 text-text-primary">
      <div className="flex justify-between">
        <Link href="/">
          <LogoIcon />
          <span className="sr-only">Voltar para a Home</span>
        </Link>
        <div className="flex gap-3">
          <MenuModal />
        </div>
      </div>
    </header>
  );
}
