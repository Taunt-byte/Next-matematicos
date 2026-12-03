import Link from "next/link";
import { areas, topicos, topicosDaArea } from "@/content";
import type { Exercicio as ExercicioTipo } from "@/content/tipos";
import { preparar } from "@/lib/exercicios";
import Exercicio from "./components/Exercicio";
import ListaTopicos from "./components/ListaTopicos";

const r = String.raw;

const exercicioDaCapa: ExercicioTipo = {
  id: "capa",
  nivel: "basico",
  enunciado: r`Quanto vale $2^{-3}$? (Pode responder como fração.)`,
  resposta: { tipo: "numero", valor: 0.125 },
  dica: r`Expoente negativo não deixa o número negativo: ele inverte a base.`,
  resolucao: [r`$2^{-3} = \dfrac{1}{2^3}$.`, r`$2^3 = 8$, então $2^{-3} = \dfrac{1}{8} = 0{,}125$.`],
};

export default function Home() {
  const primeiro = topicos[0];
  const capa = preparar(exercicioDaCapa, 0);

  return (
    <div className="mx-auto max-w-6xl px-5">
      <section className="grid items-center gap-10 py-14 md:grid-cols-[1fr_minmax(0,27rem)] md:py-20">
        <div>
          <h1 className="text-4xl font-bold sm:text-5xl">Exatas se aprende resolvendo.</h1>
          <p className="mt-5 max-w-[46ch] text-lg text-suave">
            Explicações curtas, exemplos resolvidos passo a passo e exercícios que corrigem na hora. Escolha um
            tópico e faça os exercícios sem olhar a resolução.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href={`/${primeiro.area}/${primeiro.slug}`}
              className="rounded-md bg-caneta px-5 py-2.5 font-medium text-folha hover:bg-caneta/90 dark:text-papel"
            >
              Começar por {primeiro.titulo}
            </Link>
            <Link href="#topicos" className="text-caneta underline decoration-caneta/40 underline-offset-4 hover:decoration-caneta">
              Ver todos os tópicos
            </Link>
          </div>
        </div>

        <div className="quadriculado rounded-lg border border-linha p-6 sm:p-8">
          <Exercicio ex={capa} rotulo="Tente agora" registrar={false} />
        </div>
      </section>

      <section aria-labelledby="como" className="border-t border-linha py-10">
        <h2 id="como" className="text-2xl font-semibold">
          Como cada tópico funciona
        </h2>
        <ol className="mt-5 grid gap-6 sm:grid-cols-3">
          <li>
            <p className="font-semibold">1. Leia a ideia</p>
            <p className="mt-1 text-suave">Primeiro a intuição, depois a fórmula. Os erros comuns aparecem marcados em vermelho.</p>
          </li>
          <li>
            <p className="font-semibold">2. Acompanhe os exemplos</p>
            <p className="mt-1 text-suave">Cada exemplo é resolvido passo a passo, como você faria no caderno.</p>
          </li>
          <li>
            <p className="font-semibold">3. Resolva sozinho</p>
            <p className="mt-1 text-suave">
              Os exercícios vão do básico ao desafio. Peça uma dica antes de abrir a resolução.
            </p>
          </li>
        </ol>
      </section>

      <div id="topicos" className="space-y-14 border-t border-linha pt-12">
        {areas.map((a) => {
          const lista = topicosDaArea(a.slug);
          if (lista.length === 0) return null;
          return (
            <section key={a.slug} aria-labelledby={`area-${a.slug}`}>
              <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
                <h2 id={`area-${a.slug}`} className="text-3xl font-semibold">
                  <Link href={`/${a.slug}`} className="hover:text-caneta">
                    {a.nome}
                  </Link>
                </h2>
                <p className="text-suave">{a.descricao}</p>
              </div>
              <ListaTopicos topicos={lista} />
            </section>
          );
        })}
      </div>
    </div>
  );
}
