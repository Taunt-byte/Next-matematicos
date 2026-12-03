"use client";

import { limparResolvidos, useResolvidos } from "@/lib/progresso";

export default function Progresso({ ids, compacto = false }: { ids: string[]; compacto?: boolean }) {
  const resolvidos = useResolvidos();
  const feitos = ids.filter((id) => resolvidos.has(id)).length;
  const total = ids.length;
  const pct = total ? Math.round((feitos / total) * 100) : 0;

  if (compacto) {
    return (
      <span className={`whitespace-nowrap text-sm ${feitos === total && total > 0 ? "text-acerto" : "text-suave"}`}>
        {feitos === 0 ? `${total} exercícios` : `${feitos} de ${total} resolvidos`}
      </span>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <div
        className="h-2 w-40 overflow-hidden rounded-full bg-linha"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={feitos}
        aria-label="Exercícios resolvidos"
      >
        <div className="h-full rounded-full bg-acerto transition-[width]" style={{ width: `${pct}%` }} />
      </div>
      <span className="text-sm text-suave">
        {feitos} de {total} exercícios resolvidos
      </span>
      {feitos > 0 && (
        <button
          type="button"
          onClick={() => limparResolvidos(ids)}
          className="text-sm text-suave underline underline-offset-4 hover:text-tinta"
        >
          Zerar progresso
        </button>
      )}
    </div>
  );
}
