import { Bars3Icon } from "@heroicons/react/24/outline";
import Link from "next/link";

export function Header() {
  return (
    <header className="bg-bg-primary/80 flex flex-col p-3 gap-2 fixed top-0 left-0 right-0 z-50 text-text-primary">
      <div className="flex justify-between">
        <Link href="/">logo</Link>
        <div className="flex gap-3">
          <Bars3Icon className="size-6" />
        </div>
      </div>
    </header>
  );
}
