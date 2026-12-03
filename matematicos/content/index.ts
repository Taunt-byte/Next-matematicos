import type { Area, AreaSlug, Topico } from "./tipos";
import { potenciacao } from "./topicos/potenciacao";
import { limites } from "./topicos/limites";
import { mruMruv } from "./topicos/mru-mruv";

export const areas: Area[] = [
  {
    slug: "fundamentos",
    nome: "Matemática básica",
    descricao: "A base que aparece em todo o resto: potências, frações, equações.",
  },
  {
    slug: "calculo",
    nome: "Cálculo",
    descricao: "Limites, derivadas e integrais, com intuição antes da fórmula.",
  },
  {
    slug: "fisica",
    nome: "Física",
    descricao: "Mecânica e os modelos que usam a matemática para descrever o movimento.",
  },
];

/**
 * Ordem dos tópicos dentro de cada área = ordem desta lista.
 * Para adicionar um tópico: crie o arquivo em content/topicos/ e coloque aqui.
 */
export const topicos: Topico[] = [potenciacao, limites, mruMruv];

export function getArea(slug: string) {
  return areas.find((a) => a.slug === slug);
}

export function topicosDaArea(slug: AreaSlug | string) {
  return topicos.filter((t) => t.area === slug);
}

export function getTopico(area: string, slug: string) {
  return topicos.find((t) => t.area === area && t.slug === slug);
}

export function getTopicoPorSlug(slug: string) {
  return topicos.find((t) => t.slug === slug);
}

export function vizinhos(t: Topico) {
  const lista = topicosDaArea(t.area);
  const i = lista.findIndex((x) => x.slug === t.slug);
  return { anterior: lista[i - 1], proximo: lista[i + 1] };
}
