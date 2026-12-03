import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArea, getTopico, getTopicoPorSlug, topicos, vizinhos } from "@/content";
import type { Nivel } from "@/content/tipos";
import { preparar } from "@/lib/exercicios";
import { rich, tex } from "@/lib/tex";
import Blocos, { R } from "../../components/Blocos";
import Exercicio from "../../components/Exercicio";
import Progresso from "../../components/Progresso";

type Params = { params: { area: string; topico: string } };

export function generateStaticParams() {
  return topicos.map((t) => ({ area: t.area, topico: t.slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: Params): Metadata {
  const t = getTopico(params.area, params.topico);
  return { title: t?.titulo, description: t?.resumo };
}

const niveis: { nivel: Nivel; titulo: string; texto: string }[] = [
  { nivel: "basico", titulo: "Básico", texto: "Aplicação direta do que foi explicado." },
  { nivel: "intermediario", titulo: "Intermediário", texto: "Exigem juntar duas ou mais ideias." },
  { nivel: "desafio", titulo: "Desafio", texto: "Para quando os outros estiverem tranquilos." },
];

export default function PaginaTopico({ params }: Params) {
  const t = getTopico(params.area, params.topico);
  if (!t) notFound();
  const area = getArea(t.area)!;
  const { anterior, proximo } = vizinhos(t);
  const prontos = t.exercicios.map((e, i) => preparar(e, i + 1));
  const ids = t.exercicios.map((e) => e.id);
  const prereqs = (t.prerequisitos ?? []).map(getTopicoPorSlug).filter((p) => p !== undefined);

  const sumario = [
    ...t.secoes.map((s) => ({ id: s.id, titulo: s.titulo })),
    { id: "revisao", titulo: "Para revisar" },
    { id: "exercicios", titulo: "Exercícios" },
  ];

  const Sumario = () => (
    <ol className="space-y-1.5 text-[0.95rem]">
      {sumario.map((s) => (
        <li key={s.id}>
          <a href={`#${s.id}`} className="text-suave hover:text-caneta">
            {s.titulo}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <div className="mx-auto max-w-6xl px-5 py-10 lg:grid lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-14">
      <aside className="hidden lg:block">
        <nav aria-label="Nesta página" className="sticky top-24">
          <p className="mb-3 font-semibold">Nesta página</p>
          <Sumario />
        </nav>
      </aside>

      <article className="min-w-0 max-w-texto">
        <nav aria-label="Você está em" className="text-sm text-suave">
          <Link href={`/${area.slug}`} className="hover:text-caneta hover:underline">
            {area.nome}
          </Link>
          <span aria-hidden className="mx-2">/</span>
          <span>{t.titulo}</span>
        </nav>

        <h1 className="mt-3 text-4xl font-bold sm:text-[2.75rem]">{t.titulo}</h1>
        <p className="mt-4 text-lg text-suave">{t.resumo}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          <span className="text-sm text-suave">{t.minutos} min de leitura</span>
          <Progresso ids={ids} />
        </div>

        <section className="mt-8 rounded-md border border-linha bg-folha px-5 py-4">
          <p className="font-semibold">Ao terminar, você vai conseguir:</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {t.objetivos.map((o, i) => (
              <R key={i} como="li" texto={o} />
            ))}
          </ul>
          {prereqs.length > 0 && (
            <p className="mt-3 border-t border-linha pt-3 text-[0.95rem] text-suave">
              Ajuda ter visto antes:{" "}
              {prereqs.map((p, i) => (
                <span key={p.slug}>
                  {i > 0 && ", "}
                  <Link href={`/${p.area}/${p.slug}`} className="text-caneta underline underline-offset-4">
                    {p.titulo}
                  </Link>
                </span>
              ))}
            </p>
          )}
        </section>

        <details className="mt-6 rounded-md border border-linha px-4 py-2 lg:hidden">
          <summary className="cursor-pointer font-semibold">Nesta página</summary>
          <div className="mt-2 pb-2">
            <Sumario />
          </div>
        </details>

        {t.secoes.map((s) => (
          <section key={s.id} id={s.id} className="mt-14">
            <h2 className="text-[1.9rem] font-semibold">{s.titulo}</h2>
            <Blocos blocos={s.blocos} />
          </section>
        ))}

        <section id="revisao" className="mt-16">
          <h2 className="text-[1.9rem] font-semibold">Para revisar</h2>
          <p className="mt-2 text-suave">O essencial deste tópico. Bom para olhar antes de uma prova.</p>
          <dl className="quadriculado mt-5 divide-y divide-linha rounded-md border border-linha">
            {t.revisao.map((item, i) => (
              <div key={i} className="grid gap-1 px-5 py-3 sm:grid-cols-[minmax(0,15rem)_1fr] sm:items-center sm:gap-6">
                <dt className="overflow-x-auto" dangerouslySetInnerHTML={{ __html: tex(item.tex) }} />
                <dd className="rico text-suave" dangerouslySetInnerHTML={{ __html: rich(item.texto) }} />
              </div>
            ))}
          </dl>
        </section>

        <section id="exercicios" className="mt-16">
          <h2 className="text-[1.9rem] font-semibold">Exercícios</h2>
          <p className="mt-2 text-suave">
            Escreva a resposta e clique em Verificar. Frações como <span className="whitespace-nowrap">3/2</span> e
            decimais com vírgula são aceitos. Os acertos ficam salvos neste navegador.
          </p>

          {niveis.map(({ nivel, titulo, texto }) => {
            const doNivel = prontos.filter((e) => e.nivel === nivel);
            if (doNivel.length === 0) return null;
            return (
              <div key={nivel} className="mt-10">
                <h3 className="font-livro text-xl font-semibold">{titulo}</h3>
                <p className="text-[0.95rem] text-suave">{texto}</p>
                <div className="mt-4 space-y-5">
                  {doNivel.map((e) => (
                    <Exercicio key={e.id} ex={e} />
                  ))}
                </div>
              </div>
            );
          })}
        </section>

        {(anterior || proximo) && (
          <nav aria-label="Outros tópicos" className="mt-16 grid gap-4 border-t border-linha pt-6 sm:grid-cols-2">
            {anterior ? (
              <Link href={`/${anterior.area}/${anterior.slug}`} className="group">
                <span className="block text-sm text-suave">Anterior</span>
                <span className="font-livro text-lg font-semibold group-hover:text-caneta">{anterior.titulo}</span>
              </Link>
            ) : (
              <span />
            )}
            {proximo && (
              <Link href={`/${proximo.area}/${proximo.slug}`} className="group sm:text-right">
                <span className="block text-sm text-suave">Próximo</span>
                <span className="font-livro text-lg font-semibold group-hover:text-caneta">{proximo.titulo}</span>
              </Link>
            )}
          </nav>
        )}

        <p className="mt-10 text-[0.95rem]">
          <Link href={`/${area.slug}`} className="text-caneta underline underline-offset-4">
            Todos os tópicos de {area.nome}
          </Link>
        </p>
      </article>
    </div>
  );
}
