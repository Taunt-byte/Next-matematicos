import Link from "next/link";
import { areas } from "@/content";
import TemaBotao from "./TemaBotao";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-linha bg-papel/90 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-6 px-5">
        <Link href="/" className="font-livro text-xl font-bold tracking-tight">
          Matemáticos
        </Link>
        <nav aria-label="Áreas" className="-mx-2 flex flex-1 gap-1 overflow-x-auto text-[0.95rem]">
          {areas.map((a) => (
            <Link
              key={a.slug}
              href={`/${a.slug}`}
              className="whitespace-nowrap rounded-md px-2 py-1 text-suave hover:bg-linha/60 hover:text-tinta"
            >
              {a.nome}
            </Link>
          ))}
        </nav>
        <TemaBotao />
      </div>
    </header>
  );
}
