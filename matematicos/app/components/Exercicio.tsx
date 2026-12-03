"use client";

import { useId, useState } from "react";
import type { ExercicioPronto } from "@/lib/exercicios";
import { marcarResolvido, useResolvidos } from "@/lib/progresso";

const nomeNivel = { basico: "Básico", intermediario: "Intermediário", desafio: "Desafio" } as const;

/** Aceita "1,5", "1.5", "3/2", "-4", "−4" e espaços. */
function lerNumero(entrada: string): number | null {
  const s = entrada.replace(/\s/g, "").replace(/−/g, "-").replace(/,/g, ".");
  if (s === "") return null;
  if (s.includes("/")) {
    const [a, b, ...resto] = s.split("/");
    if (resto.length) return null;
    const n = Number(a);
    const d = Number(b);
    if (!Number.isFinite(n) || !Number.isFinite(d) || d === 0) return null;
    return n / d;
  }
  const n = Number(s);
  return Number.isFinite(n) ? n : null;
}

type Estado = "nada" | "certo" | "errado" | "invalido";

export default function Exercicio({
  ex,
  rotulo,
  registrar = true,
}: {
  ex: ExercicioPronto;
  /** Texto no lugar de "Exercício N". */
  rotulo?: string;
  /** Se falso, acertar não conta no progresso (usado no exemplo da página inicial). */
  registrar?: boolean;
}) {
  const uid = useId();
  const resolvidos = useResolvidos();
  const jaResolvido = registrar && resolvidos.has(ex.id);

  const [valor, setValor] = useState("");
  const [escolha, setEscolha] = useState<number | null>(null);
  const [estado, setEstado] = useState<Estado>("nada");
  const [tentativas, setTentativas] = useState(0);
  const [verDica, setVerDica] = useState(false);
  const [verResolucao, setVerResolucao] = useState(false);

  function verificar(e: React.FormEvent) {
    e.preventDefault();
    let certo = false;
    if (ex.resposta.tipo === "numero") {
      const n = lerNumero(valor);
      if (n === null) {
        setEstado("invalido");
        return;
      }
      const tol = Math.max(ex.resposta.tolerancia, Math.abs(ex.resposta.valor) * 1e-9);
      certo = Math.abs(n - ex.resposta.valor) <= tol;
    } else {
      if (escolha === null) {
        setEstado("invalido");
        return;
      }
      certo = escolha === ex.resposta.correta;
    }
    setTentativas((t) => t + 1);
    setEstado(certo ? "certo" : "errado");
    if (certo && registrar) marcarResolvido(ex.id);
  }

  const mensagem = {
    nada: null,
    certo: "Correto.",
    errado:
      tentativas >= 2 && ex.dica && !verDica
        ? "Ainda não. Que tal abrir a dica?"
        : "Ainda não. Confira a conta, os sinais e tente de novo.",
    invalido:
      ex.resposta.tipo === "numero" ? "Digite um número, como 2,5 ou 5/2." : "Escolha uma das alternativas.",
  }[estado];

  return (
    <article
      id={registrar ? ex.id : undefined}
      className={
        registrar
          ? `rounded-lg border bg-folha p-5 sm:p-6 ${estado === "certo" ? "border-acerto/60" : "border-linha"}`
          : ""
      }
    >
      <header className="mb-3 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="font-livro text-lg font-semibold">{rotulo ?? `Exercício ${ex.numero}`}</h3>
        <span className="text-sm text-suave">{nomeNivel[ex.nivel]}</span>
        {jaResolvido && <span className="ml-auto text-sm font-medium text-acerto">Resolvido</span>}
      </header>

      <div className="rico" dangerouslySetInnerHTML={{ __html: ex.enunciado }} />

      <form onSubmit={verificar} className="mt-4">
        {ex.resposta.tipo === "numero" ? (
          <div className="flex flex-wrap items-center gap-3">
            <label htmlFor={`${uid}-r`} className="sr-only">
              Sua resposta
            </label>
            <div className="flex items-center rounded-md border border-linha bg-papel focus-within:border-caneta">
              <input
                id={`${uid}-r`}
                inputMode="decimal"
                autoComplete="off"
                value={valor}
                onChange={(e) => {
                  setValor(e.target.value);
                  if (estado !== "certo") setEstado("nada");
                }}
                placeholder="Sua resposta"
                className="w-40 bg-transparent px-3 py-2 outline-none placeholder:text-suave/70"
                aria-describedby={`${uid}-fb`}
              />
              {ex.resposta.unidade && <span className="pr-3 text-suave">{ex.resposta.unidade}</span>}
            </div>
            <BotaoVerificar />
          </div>
        ) : (
          <fieldset>
            <legend className="sr-only">Alternativas</legend>
            <div className="grid gap-2">
              {ex.resposta.opcoes.map((op, i) => {
                const marcada = escolha === i;
                const corDepois =
                  estado === "certo" && marcada
                    ? "border-acerto bg-acerto/10"
                    : estado === "errado" && marcada
                      ? "border-erro bg-erro/5"
                      : marcada
                        ? "border-caneta bg-caneta/5"
                        : "border-linha hover:border-suave";
                return (
                  <label
                    key={i}
                    className={`flex cursor-pointer items-center gap-3 rounded-md border px-3 py-2 ${corDepois}`}
                  >
                    <input
                      type="radio"
                      name={`${uid}-op`}
                      checked={marcada}
                      onChange={() => {
                        setEscolha(i);
                        if (estado !== "certo") setEstado("nada");
                      }}
                      className="accent-[rgb(var(--caneta))]"
                    />
                    <span className="rico" dangerouslySetInnerHTML={{ __html: op }} />
                  </label>
                );
              })}
            </div>
            <div className="mt-3">
              <BotaoVerificar />
            </div>
          </fieldset>
        )}

        <p
          id={`${uid}-fb`}
          aria-live="polite"
          className={`mt-2 min-h-[1.5em] text-[0.95rem] font-medium ${
            estado === "certo" ? "text-acerto" : estado === "nada" ? "" : "text-erro"
          }`}
        >
          {mensagem}
        </p>
      </form>

      <div className="flex flex-wrap gap-x-5 gap-y-2 text-[0.95rem]">
        {ex.dica && (
          <button
            type="button"
            aria-expanded={verDica}
            onClick={() => setVerDica((v) => !v)}
            className="text-caneta underline decoration-caneta/40 underline-offset-4 hover:decoration-caneta"
          >
            {verDica ? "Esconder dica" : "Mostrar dica"}
          </button>
        )}
        <button
          type="button"
          aria-expanded={verResolucao}
          onClick={() => setVerResolucao((v) => !v)}
          className="text-caneta underline decoration-caneta/40 underline-offset-4 hover:decoration-caneta"
        >
          {verResolucao ? "Esconder resolução" : estado === "certo" ? "Comparar com a resolução" : "Ver resolução"}
        </button>
      </div>

      {verDica && ex.dica && (
        <div className="rico mt-3 rounded-md bg-marca/25 px-4 py-2 dark:bg-marca/10">
          <span className="font-semibold">Dica: </span>
          <span dangerouslySetInnerHTML={{ __html: ex.dica }} />
        </div>
      )}

      {verResolucao && (
        <ol className="quadriculado mt-3 list-decimal space-y-2 rounded-md border border-linha py-3 pl-9 pr-4">
          {ex.resolucao.map((passo, i) => (
            <li key={i} className="rico" dangerouslySetInnerHTML={{ __html: passo }} />
          ))}
        </ol>
      )}
    </article>
  );
}

function BotaoVerificar() {
  return (
    <button
      type="submit"
      className="rounded-md bg-caneta px-4 py-2 font-medium text-folha hover:bg-caneta/90 dark:text-papel"
    >
      Verificar
    </button>
  );
}
