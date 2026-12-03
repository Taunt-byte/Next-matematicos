import type { Topico } from "../tipos";

const r = String.raw;

export const limites: Topico = {
  slug: "limites",
  area: "calculo",
  titulo: "Limites",
  resumo: "O que acontece com uma função perto de um ponto: limites laterais, indeterminação 0/0, limites no infinito e o limite trigonométrico fundamental.",
  minutos: 40,
  prerequisitos: ["potenciacao"],
  objetivos: [
    r`explicar com suas palavras o que $\lim_{x \to a} f(x) = L$ significa`,
    r`decidir se um limite existe usando os limites laterais`,
    r`resolver indeterminações $\frac{0}{0}$ fatorando ou racionalizando`,
    r`calcular limites de funções racionais quando $x \to \infty$`,
  ],
  secoes: [
    {
      id: "ideia",
      titulo: "A ideia",
      blocos: [
        {
          tipo: "texto",
          texto: r`O limite responde a uma pergunta simples: **de qual valor $f(x)$ se aproxima quando $x$ chega cada vez mais perto de $a$?** O valor da função exatamente em $a$ não importa. Ele pode nem existir.`,
        },
        {
          tipo: "texto",
          texto: r`Veja $f(x) = \dfrac{x^2 - 1}{x - 1}$. Em $x = 1$ a conta dá $\frac{0}{0}$, então $f(1)$ não existe. Mas podemos olhar o que acontece perto de $1$:`,
        },
        {
          tipo: "tabela",
          cabecalho: [r`$x$ (pela esquerda)`, r`$f(x)$`, r`$x$ (pela direita)`, r`$f(x)$`],
          linhas: [
            [r`$0{,}9$`, r`$1{,}9$`, r`$1{,}1$`, r`$2{,}1$`],
            [r`$0{,}99$`, r`$1{,}99$`, r`$1{,}01$`, r`$2{,}01$`],
            [r`$0{,}999$`, r`$1{,}999$`, r`$1{,}001$`, r`$2{,}001$`],
          ],
          legenda: r`Dos dois lados, $f(x)$ se aproxima de $2$.`,
        },
        {
          tipo: "figura",
          id: "limite-buraco",
          legenda: r`O gráfico é a reta $y = x + 1$ com um buraco em $x = 1$. A função não está definida ali, mas o limite é $2$.`,
        },
        { tipo: "formula", tex: r`\lim_{x \to 1} \frac{x^2 - 1}{x - 1} = 2`, legenda: r`Lê-se: "o limite de $f(x)$ quando $x$ tende a $1$ é $2$".` },
      ],
    },
    {
      id: "laterais",
      titulo: "Limites laterais",
      blocos: [
        {
          tipo: "texto",
          texto: r`Podemos nos aproximar de $a$ só pela esquerda (valores menores que $a$) ou só pela direita (valores maiores). Cada caminho tem sua notação:`,
        },
        { tipo: "equacao", tex: r`\lim_{x \to a^-} f(x) \quad \text{(pela esquerda)} \qquad \lim_{x \to a^+} f(x) \quad \text{(pela direita)}` },
        {
          tipo: "definicao",
          titulo: "Quando o limite existe",
          texto: r`O limite $\lim_{x \to a} f(x)$ existe **somente se** os dois limites laterais existem e são iguais. Se forem diferentes, o limite não existe.`,
        },
        {
          tipo: "exemplo",
          enunciado: r`Existe $\lim_{x \to 0} \dfrac{|x|}{x}$?`,
          passos: [
            r`Para $x > 0$, $|x| = x$, então $\dfrac{|x|}{x} = 1$. Logo $\lim_{x \to 0^+} \dfrac{|x|}{x} = 1$.`,
            r`Para $x < 0$, $|x| = -x$, então $\dfrac{|x|}{x} = -1$. Logo $\lim_{x \to 0^-} \dfrac{|x|}{x} = -1$.`,
            r`Os laterais são diferentes ($1 \neq -1$).`,
          ],
          resposta: "O limite não existe.",
        },
        { tipo: "figura", id: "limite-laterais", legenda: r`Gráfico de $\frac{|x|}{x}$: a função "pula" de $-1$ para $1$ em $x = 0$.` },
      ],
    },
    {
      id: "substituicao",
      titulo: "Primeiro passo: substituir",
      blocos: [
        {
          tipo: "texto",
          texto: r`Para polinômios, raízes, exponenciais, seno, cosseno e quocientes desses (com denominador diferente de zero), o limite é simplesmente o valor da função no ponto. Por isso, **comece sempre substituindo**.`,
        },
        {
          tipo: "exemplo",
          enunciado: r`Calcule $\lim_{x \to 2} (3x^2 - x)$.`,
          passos: [r`Substituindo $x = 2$: $3 \cdot 2^2 - 2 = 12 - 2$.`],
          resposta: r`$10$`,
        },
        {
          tipo: "texto",
          texto: "O resultado da substituição diz o que fazer em seguida:",
        },
        {
          tipo: "tabela",
          cabecalho: ["A substituição deu", "O que significa", "Próximo passo"],
          linhas: [
            [r`um número, como $10$`, "esse é o limite", "pronto"],
            [r`$\frac{k}{0}$ com $k \neq 0$`, r`a função cresce sem parar ($\pm\infty$)`, "estude os sinais pelos laterais"],
            [r`$\frac{0}{0}$`, "indeterminação: ainda não sabemos", "fatore, racionalize ou simplifique"],
          ],
        },
      ],
    },
    {
      id: "indeterminacao",
      titulo: "Indeterminação 0/0",
      blocos: [
        {
          tipo: "atencao",
          texto: r`$\frac{0}{0}$ **não** quer dizer que o limite é $0$, nem que não existe. Quer dizer que a expressão esconde um fator que zera em cima e embaixo. O trabalho é encontrar e cancelar esse fator.`,
        },
        {
          tipo: "exemplo",
          titulo: "por fatoração",
          enunciado: r`Calcule $\lim_{x \to 3} \dfrac{x^2 - 9}{x - 3}$.`,
          passos: [
            r`Substituindo, dá $\frac{9 - 9}{3 - 3} = \frac{0}{0}$. Indeterminação.`,
            r`Diferença de quadrados: $x^2 - 9 = (x - 3)(x + 3)$.`,
            r`$\dfrac{(x - 3)(x + 3)}{x - 3} = x + 3$, para $x \neq 3$. O limite não olha para $x = 3$, então podemos cancelar.`,
            r`$\lim_{x \to 3} (x + 3) = 6$.`,
          ],
          resposta: r`$6$`,
        },
        {
          tipo: "exemplo",
          titulo: "por racionalização",
          enunciado: r`Calcule $\lim_{x \to 0} \dfrac{\sqrt{x + 4} - 2}{x}$.`,
          passos: [
            r`Substituindo, dá $\frac{2 - 2}{0} = \frac{0}{0}$.`,
            r`Multiplique em cima e embaixo pelo conjugado $\sqrt{x+4} + 2$:
$$\frac{(\sqrt{x+4} - 2)(\sqrt{x+4} + 2)}{x(\sqrt{x+4} + 2)} = \frac{(x + 4) - 4}{x(\sqrt{x+4} + 2)} = \frac{x}{x(\sqrt{x+4} + 2)}$$`,
            r`Cancele o $x$: sobra $\dfrac{1}{\sqrt{x+4} + 2}$.`,
            r`Agora substitua: $\dfrac{1}{\sqrt{4} + 2} = \dfrac{1}{4}$.`,
          ],
          resposta: r`$\frac{1}{4}$`,
        },
      ],
    },
    {
      id: "infinito",
      titulo: "Limites infinitos e no infinito",
      blocos: [
        {
          tipo: "texto",
          texto: r`Duas situações diferentes usam o símbolo $\infty$. Na primeira, $x$ chega perto de um número e $f(x)$ explode. Na segunda, $x$ cresce sem parar e queremos saber para onde $f(x)$ vai.`,
        },
        { tipo: "equacao", tex: r`\lim_{x \to 0^+} \frac{1}{x} = +\infty \qquad \lim_{x \to 0^-} \frac{1}{x} = -\infty \qquad \lim_{x \to \infty} \frac{1}{x} = 0` },
        {
          tipo: "texto",
          texto: r`Para um quociente de polinômios com $x \to \infty$, divida tudo pela maior potência de $x$ do denominador. Os termos com $x$ no denominador vão a zero.`,
        },
        {
          tipo: "exemplo",
          enunciado: r`Calcule $\lim_{x \to \infty} \dfrac{3x^2 + 1}{2x^2 - x}$.`,
          passos: [
            r`Divida tudo por $x^2$: $\dfrac{3 + \frac{1}{x^2}}{2 - \frac{1}{x}}$.`,
            r`Quando $x \to \infty$, $\frac{1}{x^2} \to 0$ e $\frac{1}{x} \to 0$.`,
            r`Sobra $\dfrac{3}{2}$.`,
          ],
          resposta: r`$\frac{3}{2}$`,
        },
        {
          tipo: "tabela",
          cabecalho: ["Comparando os graus", r`$\lim_{x \to \infty} \frac{P(x)}{Q(x)}$`],
          linhas: [
            ["grau de cima menor", r`$0$`],
            ["graus iguais", "razão entre os coeficientes dos termos de maior grau"],
            ["grau de cima maior", r`$+\infty$ ou $-\infty$ (depende dos sinais)`],
          ],
        },
      ],
    },
    {
      id: "trigonometrico",
      titulo: "Limite trigonométrico fundamental",
      blocos: [
        {
          tipo: "texto",
          texto: r`Este limite aparece o tempo todo em cálculo e serve de base para a derivada do seno. Ele vale com $x$ em **radianos**.`,
        },
        { tipo: "formula", tex: r`\lim_{x \to 0} \frac{\sin x}{x} = 1` },
        {
          tipo: "exemplo",
          enunciado: r`Calcule $\lim_{x \to 0} \dfrac{\sin 3x}{x}$.`,
          passos: [
            r`Para usar o limite fundamental, o que está dentro do seno precisa aparecer também no denominador.`,
            r`Multiplique e divida por $3$: $\dfrac{\sin 3x}{x} = 3 \cdot \dfrac{\sin 3x}{3x}$.`,
            r`Com $u = 3x$, quando $x \to 0$ também $u \to 0$, e $\dfrac{\sin u}{u} \to 1$.`,
            r`O limite é $3 \cdot 1 = 3$.`,
          ],
          resposta: r`$3$`,
        },
      ],
    },
  ],
  revisao: [
    { tex: r`\lim_{x \to a} f(x) = L`, texto: r`$f(x)$ se aproxima de $L$ quando $x$ se aproxima de $a$` },
    { tex: r`\lim_{x \to a^-} f = \lim_{x \to a^+} f`, texto: "condição para o limite existir" },
    { tex: r`\tfrac{0}{0}`, texto: "indeterminação: fatore ou racionalize" },
    { tex: r`\lim_{x \to \infty} \tfrac{1}{x^n} = 0`, texto: r`para $n > 0$` },
    { tex: r`\lim_{x \to 0} \tfrac{\sin x}{x} = 1`, texto: "limite trigonométrico fundamental" },
  ],
  exercicios: [
    {
      id: "lim-1",
      nivel: "basico",
      enunciado: r`Calcule $\lim_{x \to 2} (x^2 + 3x - 1)$.`,
      resposta: { tipo: "numero", valor: 9 },
      dica: "É um polinômio: basta substituir.",
      resolucao: [r`Substituindo $x = 2$: $2^2 + 3 \cdot 2 - 1 = 4 + 6 - 1 = 9$.`],
    },
    {
      id: "lim-2",
      nivel: "basico",
      enunciado: r`Calcule $\lim_{x \to -1} \dfrac{2x + 5}{x + 3}$.`,
      resposta: { tipo: "numero", valor: 1.5 },
      dica: "Substitua e confira se o denominador é diferente de zero.",
      resolucao: [r`Numerador: $2(-1) + 5 = 3$. Denominador: $-1 + 3 = 2$.`, r`O limite é $\frac{3}{2} = 1{,}5$.`],
    },
    {
      id: "lim-3",
      nivel: "intermediario",
      enunciado: r`Calcule $\lim_{x \to 4} \dfrac{x^2 - 16}{x - 4}$.`,
      resposta: { tipo: "numero", valor: 8 },
      dica: r`Substituir dá $\frac{0}{0}$. Use diferença de quadrados.`,
      resolucao: [r`$x^2 - 16 = (x - 4)(x + 4)$.`, r`Cancelando, sobra $x + 4$.`, r`$\lim_{x \to 4} (x + 4) = 8$.`],
    },
    {
      id: "lim-4",
      nivel: "intermediario",
      enunciado: r`Calcule $\lim_{x \to 1} \dfrac{x^2 - 3x + 2}{x - 1}$.`,
      resposta: { tipo: "numero", valor: -1 },
      dica: r`Se $x = 1$ zera o numerador, então $(x - 1)$ é um fator dele.`,
      resolucao: [
        r`Substituindo, dá $\frac{1 - 3 + 2}{0} = \frac{0}{0}$.`,
        r`Fatorando: $x^2 - 3x + 2 = (x - 1)(x - 2)$.`,
        r`Cancelando, sobra $x - 2$, e $\lim_{x \to 1} (x - 2) = -1$.`,
      ],
    },
    {
      id: "lim-5",
      nivel: "intermediario",
      enunciado: r`Calcule $\lim_{x \to 9} \dfrac{\sqrt{x} - 3}{x - 9}$. (Pode responder como fração.)`,
      resposta: { tipo: "numero", valor: 1 / 6, tolerancia: 0.001 },
      dica: r`Multiplique em cima e embaixo por $\sqrt{x} + 3$.`,
      resolucao: [
        r`$\dfrac{(\sqrt{x} - 3)(\sqrt{x} + 3)}{(x - 9)(\sqrt{x} + 3)} = \dfrac{x - 9}{(x - 9)(\sqrt{x} + 3)}$.`,
        r`Cancelando, sobra $\dfrac{1}{\sqrt{x} + 3}$.`,
        r`Em $x = 9$: $\dfrac{1}{3 + 3} = \dfrac{1}{6}$.`,
      ],
    },
    {
      id: "lim-6",
      nivel: "intermediario",
      enunciado: r`Calcule $\lim_{x \to \infty} \dfrac{5x^3 - 2x}{2x^3 + 7}$.`,
      resposta: { tipo: "numero", valor: 2.5 },
      dica: "Os graus de cima e de baixo são iguais.",
      resolucao: [
        r`Divida tudo por $x^3$: $\dfrac{5 - \frac{2}{x^2}}{2 + \frac{7}{x^3}}$.`,
        r`Os termos com $x$ no denominador vão a $0$. Sobra $\frac{5}{2} = 2{,}5$.`,
      ],
    },
    {
      id: "lim-7",
      nivel: "intermediario",
      enunciado: r`Quanto vale $\lim_{x \to 3^+} \dfrac{1}{x - 3}$?`,
      resposta: { tipo: "opcoes", opcoes: [r`$0$`, r`$+\infty$`, r`$-\infty$`, r`$3$`], correta: 1 },
      dica: r`Para $x$ um pouco maior que $3$, o denominador é um número positivo bem pequeno.`,
      resolucao: [
        r`Com $x \to 3^+$, temos $x - 3 \to 0$ por valores positivos (por exemplo, $0{,}001$).`,
        r`$1$ dividido por um positivo cada vez menor fica cada vez maior: o limite é $+\infty$.`,
      ],
    },
    {
      id: "lim-8",
      nivel: "desafio",
      enunciado: r`Calcule $\lim_{x \to 2} \dfrac{x^3 - 8}{x - 2}$.`,
      resposta: { tipo: "numero", valor: 12 },
      dica: r`Diferença de cubos: $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$.`,
      resolucao: [
        r`$x^3 - 8 = (x - 2)(x^2 + 2x + 4)$.`,
        r`Cancelando, sobra $x^2 + 2x + 4$.`,
        r`Em $x = 2$: $4 + 4 + 4 = 12$.`,
      ],
    },
    {
      id: "lim-9",
      nivel: "desafio",
      enunciado: r`Calcule $\lim_{x \to 0} \dfrac{\sin 5x}{2x}$.`,
      resposta: { tipo: "numero", valor: 2.5 },
      dica: r`Faça aparecer $5x$ no denominador.`,
      resolucao: [
        r`$\dfrac{\sin 5x}{2x} = \dfrac{5}{2} \cdot \dfrac{\sin 5x}{5x}$.`,
        r`Como $\dfrac{\sin 5x}{5x} \to 1$, o limite é $\frac{5}{2} = 2{,}5$.`,
      ],
    },
  ],
};
