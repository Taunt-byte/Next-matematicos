import katex from "katex";

/**
 * Converte texto com matemática em HTML.
 *
 *   $...$    → fórmula na linha do texto
 *   $$...$$  → fórmula em destaque (centralizada)
 *   **...**  → negrito
 *
 * Usado só no servidor: o navegador recebe o HTML pronto, sem precisar
 * baixar o KaTeX em JavaScript.
 */

function escapar(s: string) {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function textoSimples(s: string) {
  return escapar(s)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\n/g, "<br />");
}

export function tex(fonte: string, destaque = false) {
  return katex.renderToString(fonte, {
    displayMode: destaque,
    throwOnError: false,
    strict: false,
  });
}

export function rich(texto: string) {
  // 1. Troca cada fórmula por um marcador, para o negrito poder envolver fórmulas.
  const formulas: string[] = [];
  const semFormulas = texto.replace(/\$\$([\s\S]+?)\$\$|\$([^$]+?)\$/g, (_, bloco, linha) => {
    formulas.push(bloco !== undefined ? tex(bloco, true) : tex(linha, false));
    return `\u0000${formulas.length - 1}\u0000`;
  });
  // 2. Formata o texto e devolve as fórmulas no lugar dos marcadores.
  return textoSimples(semFormulas).replace(/\u0000(\d+)\u0000/g, (_, i) => formulas[Number(i)]);
}
