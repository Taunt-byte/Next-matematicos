import type { Exercicio, Nivel } from "@/content/tipos";
import { rich } from "./tex";

/** Exercício com o LaTeX já convertido em HTML, pronto para o componente interativo. */
export type ExercicioPronto = {
  id: string;
  numero: number;
  nivel: Nivel;
  enunciado: string;
  resposta:
    | { tipo: "numero"; valor: number; tolerancia: number; unidade?: string }
    | { tipo: "opcoes"; opcoes: string[]; correta: number };
  dica?: string;
  resolucao: string[];
};

export function preparar(ex: Exercicio, numero: number): ExercicioPronto {
  return {
    id: ex.id,
    numero,
    nivel: ex.nivel,
    enunciado: rich(ex.enunciado),
    resposta:
      ex.resposta.tipo === "numero"
        ? {
            tipo: "numero",
            valor: ex.resposta.valor,
            tolerancia: ex.resposta.tolerancia ?? 1e-6,
            unidade: ex.resposta.unidade,
          }
        : { tipo: "opcoes", opcoes: ex.resposta.opcoes.map(rich), correta: ex.resposta.correta },
    dica: ex.dica ? rich(ex.dica) : undefined,
    resolucao: ex.resolucao.map(rich),
  };
}

export const nomeNivel: Record<Nivel, string> = {
  basico: "Básico",
  intermediario: "Intermediário",
  desafio: "Desafio",
};
