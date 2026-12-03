import Link from "next/link";
import type { Topico } from "@/content/tipos";
import Progresso from "./Progresso";

/** Lista numerada: a ordem é a sugestão de estudo dentro da área. */
export default function ListaTopicos({ topicos }: { topicos: Topico[] }) {
  return (
    <ol className="divide-y divide-linha border-y border-linha">
      {topicos.map((t, i) => (
        <li key={t.slug}>
          <Link
            href={`/${t.area}/${t.slug}`}
            className="group grid grid-cols-[2.25rem_1fr] gap-x-4 py-5 sm:grid-cols-[2.5rem_1fr_auto]"
          >
            <span className="font-livro text-2xl leading-tight text-suave">{i + 1}</span>
            <span>
              <span className="font-livro text-xl font-semibold group-hover:text-caneta group-hover:underline group-hover:underline-offset-4">
                {t.titulo}
              </span>
              <span className="mt-1 block max-w-texto text-[0.97rem] text-suave">{t.resumo}</span>
            </span>
            <span className="col-start-2 mt-2 text-sm text-suave sm:col-start-3 sm:mt-1 sm:text-right">
              <span className="block">{t.minutos} min de leitura</span>
              <Progresso ids={t.exercicios.map((e) => e.id)} compacto />
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
