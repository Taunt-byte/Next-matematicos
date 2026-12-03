import type { Bloco } from "@/content/tipos";
import { rich, tex } from "@/lib/tex";
import Figura from "./Figuras";

/** Texto do conteúdo, já com a matemática renderizada. */
export function R({
  texto,
  como: Tag = "span",
  className,
}: {
  texto: string;
  como?: "span" | "p" | "div" | "li" | "td" | "th" | "figcaption";
  className?: string;
}) {
  return <Tag className={`rico ${className ?? ""}`} dangerouslySetInnerHTML={{ __html: rich(texto) }} />;
}

function Html({ html, className }: { html: string; className?: string }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}

function UmBloco({ b }: { b: Bloco }) {
  switch (b.tipo) {
    case "texto":
      return <R como="p" texto={b.texto} className="my-4" />;

    case "formula":
      return (
        <figure className="my-7 text-center">
          <div className="max-w-full overflow-x-auto py-1">
            <Html html={tex(b.tex, true)} className="marca-texto inline-block px-7 [&_.katex-display]:m-0" />
          </div>
          {b.legenda && <R como="figcaption" texto={b.legenda} className="mt-2 text-[0.95rem] text-suave" />}
        </figure>
      );

    case "equacao":
      return <Html html={tex(b.tex, true)} className="rico my-5 overflow-x-auto" />;

    case "lista": {
      const Lista = b.numerada ? "ol" : "ul";
      return (
        <Lista className={`my-4 space-y-1 pl-6 ${b.numerada ? "list-decimal" : "list-disc"}`}>
          {b.itens.map((item, i) => (
            <R key={i} como="li" texto={item} />
          ))}
        </Lista>
      );
    }

    case "definicao":
      return (
        <div className="my-6 border-l-4 border-caneta py-1 pl-4">
          <p className="font-semibold text-caneta">{b.titulo}</p>
          <R como="p" texto={b.texto} />
        </div>
      );

    case "exemplo":
      return (
        <section className="quadriculado my-8 rounded-md border border-linha px-5 py-4" aria-label="Exemplo resolvido">
          <p className="text-[0.95rem] font-semibold text-caneta">
            Exemplo resolvido{b.titulo ? ` ${b.titulo}` : ""}
          </p>
          <R como="p" texto={b.enunciado} className="mt-1 font-medium" />
          <ol className="mt-3 list-decimal space-y-2 pl-6">
            {b.passos.map((p, i) => (
              <R key={i} como="li" texto={p} />
            ))}
          </ol>
          {b.resposta && (
            <p className="mt-3 border-t border-linha pt-3">
              <span className="font-semibold">Resposta: </span>
              <R texto={b.resposta} />
            </p>
          )}
        </section>
      );

    case "atencao":
      return (
        <aside className="my-7 rounded-r-md border-l-4 border-erro bg-erro/[0.06] py-3 pl-4 pr-4">
          <p className="font-semibold text-erro">{b.titulo ?? "Atenção"}</p>
          <R como="p" texto={b.texto} />
        </aside>
      );

    case "tabela":
      return (
        <figure className="my-6">
          <div className="overflow-x-auto rounded-md border border-linha bg-folha">
            <table className="w-full border-collapse text-left text-[0.97rem]">
              <thead>
                <tr className="border-b border-linha">
                  {b.cabecalho.map((c, i) => (
                    <R key={i} como="th" texto={c} className="px-4 py-2 font-semibold" />
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.linhas.map((linha, i) => (
                  <tr key={i} className="border-b border-linha/70 last:border-0">
                    {linha.map((c, j) => (
                      <R key={j} como="td" texto={c} className="px-4 py-2 align-middle" />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {b.legenda && <R como="figcaption" texto={b.legenda} className="mt-2 text-[0.95rem] text-suave" />}
        </figure>
      );

    case "figura":
      return (
        <figure className="my-8 flex flex-col items-center">
          <Figura id={b.id} />
          {b.legenda && <R como="figcaption" texto={b.legenda} className="mt-2 max-w-md text-center text-[0.95rem] text-suave" />}
        </figure>
      );
  }
}

export default function Blocos({ blocos }: { blocos: Bloco[] }) {
  return (
    <>
      {blocos.map((b, i) => (
        <UmBloco key={i} b={b} />
      ))}
    </>
  );
}
