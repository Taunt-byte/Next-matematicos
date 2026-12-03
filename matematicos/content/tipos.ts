/*
 * Formato do conteúdo.
 *
 * Todo texto aceita matemática em LaTeX:
 *   $x^2$        → na linha
 *   $$x^2$$      → em destaque
 *   **negrito**
 *
 * Dica: escreva os textos com r`...` (String.raw) para não precisar
 * dobrar as barras invertidas do LaTeX. Evite começar uma fórmula com
 * "{" logo depois do "$" (o JavaScript entende "${" como variável).
 */

export type AreaSlug = "fundamentos" | "calculo" | "fisica";

export type Area = {
  slug: AreaSlug;
  nome: string;
  descricao: string;
};

export type FiguraId = "limite-buraco" | "limite-laterais" | "mru-grafico" | "mruv-grafico";

export type Bloco =
  | { tipo: "texto"; texto: string }
  /** Fórmula importante: aparece marcada com marca-texto. */
  | { tipo: "formula"; tex: string; legenda?: string }
  /** Conta ou expressão em destaque, sem marca-texto. */
  | { tipo: "equacao"; tex: string }
  | { tipo: "lista"; itens: string[]; numerada?: boolean }
  | { tipo: "definicao"; titulo: string; texto: string }
  | { tipo: "exemplo"; titulo?: string; enunciado: string; passos: string[]; resposta?: string }
  /** Erro comum ou detalhe que costuma derrubar na prova. */
  | { tipo: "atencao"; titulo?: string; texto: string }
  | { tipo: "tabela"; cabecalho: string[]; linhas: string[][]; legenda?: string }
  | { tipo: "figura"; id: FiguraId; legenda?: string };

export type Nivel = "basico" | "intermediario" | "desafio";

export type Resposta =
  /** Aceita 1,5 · 1.5 · 3/2 · -4 etc. */
  | { tipo: "numero"; valor: number; tolerancia?: number; unidade?: string }
  | { tipo: "opcoes"; opcoes: string[]; correta: number };

export type Exercicio = {
  id: string;
  nivel: Nivel;
  enunciado: string;
  resposta: Resposta;
  dica?: string;
  /** Cada item é um passo da resolução. */
  resolucao: string[];
};

export type Secao = {
  id: string;
  titulo: string;
  blocos: Bloco[];
};

export type Topico = {
  slug: string;
  area: AreaSlug;
  titulo: string;
  resumo: string;
  minutos: number;
  prerequisitos?: string[];
  objetivos: string[];
  secoes: Secao[];
  /** Cartão "Para revisar" no fim da página. */
  revisao: { tex: string; texto: string }[];
  exercicios: Exercicio[];
};
