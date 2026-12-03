import type { Topico } from "../tipos";

const r = String.raw;

export const potenciacao: Topico = {
  slug: "potenciacao",
  area: "fundamentos",
  titulo: "Potenciação",
  resumo: "Multiplicação repetida, expoentes zero, negativos e fracionários, e as propriedades que simplificam qualquer conta.",
  minutos: 25,
  objetivos: [
    r`calcular potências com base negativa sem errar o sinal`,
    r`entender por que $a^0 = 1$ e o que significa $a^{-n}$`,
    r`usar as propriedades para simplificar expressões`,
    r`transformar expoente fracionário em raiz`,
  ],
  secoes: [
    {
      id: "ideia",
      titulo: "A ideia",
      blocos: [
        {
          tipo: "texto",
          texto: r`Potenciação é uma forma curta de escrever uma multiplicação de fatores iguais. Em vez de $2 \cdot 2 \cdot 2 \cdot 2 \cdot 2$, escrevemos $2^5$.`,
        },
        {
          tipo: "formula",
          tex: r`a^n = \underbrace{a \cdot a \cdot a \cdots a}_{n \text{ fatores}}`,
          legenda: r`$a$ é a **base**, $n$ é o **expoente** e o resultado é a **potência**.`,
        },
        {
          tipo: "texto",
          texto: r`Com base negativa, o sinal depende do expoente: um número par de fatores negativos dá resultado positivo, um número ímpar dá negativo.`,
        },
        { tipo: "equacao", tex: r`(-2)^3 = (-2)(-2)(-2) = -8 \qquad (-2)^4 = (-2)(-2)(-2)(-2) = 16` },
        {
          tipo: "atencao",
          titulo: "Parênteses mudam tudo",
          texto: r`Em $-2^4$ o expoente vale só para o $2$, então $-2^4 = -(2^4) = -16$. Já em $(-2)^4$ o expoente vale para o $-2$ inteiro, e o resultado é $16$.`,
        },
      ],
    },
    {
      id: "zero-e-negativo",
      titulo: "Expoente zero e expoente negativo",
      blocos: [
        {
          tipo: "texto",
          texto: r`Olhe o que acontece quando o expoente diminui de 1 em 1: a potência é dividida pela base a cada passo. Seguindo o mesmo padrão, chegamos ao expoente zero e aos negativos sem precisar decorar nada.`,
        },
        {
          tipo: "tabela",
          cabecalho: ["Potência", "Valor", "O que aconteceu"],
          linhas: [
            [r`$2^3$`, r`$8$`, ""],
            [r`$2^2$`, r`$4$`, r`dividiu por 2`],
            [r`$2^1$`, r`$2$`, r`dividiu por 2`],
            [r`$2^0$`, r`$1$`, r`dividiu por 2`],
            [r`$2^{-1}$`, r`$\tfrac{1}{2}$`, r`dividiu por 2`],
            [r`$2^{-2}$`, r`$\tfrac{1}{4}$`, r`dividiu por 2`],
          ],
        },
        {
          tipo: "formula",
          tex: r`a^0 = 1 \qquad a^{-n} = \frac{1}{a^n} \qquad (a \neq 0)`,
        },
        {
          tipo: "texto",
          texto: r`Expoente negativo **não deixa o número negativo**: ele inverte a base. Para frações, inverter significa trocar numerador e denominador:`,
        },
        { tipo: "formula", tex: r`\left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^{n}` },
        {
          tipo: "exemplo",
          enunciado: r`Calcule $\left(\frac{2}{3}\right)^{-2}$.`,
          passos: [
            r`O expoente negativo inverte a fração: $\left(\frac{2}{3}\right)^{-2} = \left(\frac{3}{2}\right)^{2}$.`,
            r`Agora é uma potência comum: $\frac{3^2}{2^2} = \frac{9}{4}$.`,
          ],
          resposta: r`$\frac{9}{4}$`,
        },
        {
          tipo: "atencao",
          texto: r`$0^0$ não tem um valor definido na aritmética básica, e $0^{-1}$ não existe, porque seria $\frac{1}{0}$.`,
        },
      ],
    },
    {
      id: "propriedades",
      titulo: "Propriedades",
      blocos: [
        {
          tipo: "texto",
          texto: r`Todas as propriedades abaixo saem da definição: basta escrever os fatores e contar. Se esquecer alguma na prova, refaça com um exemplo pequeno, como $2^2 \cdot 2^3 = (2 \cdot 2)(2 \cdot 2 \cdot 2) = 2^5$.`,
        },
        {
          tipo: "tabela",
          cabecalho: ["Propriedade", "Regra", "Exemplo"],
          linhas: [
            ["Produto de mesma base", r`$a^m \cdot a^n = a^{m+n}$`, r`$3^2 \cdot 3^4 = 3^6$`],
            ["Divisão de mesma base", r`$\dfrac{a^m}{a^n} = a^{m-n}$`, r`$\dfrac{5^7}{5^3} = 5^4$`],
            ["Potência de potência", r`$(a^m)^n = a^{m \cdot n}$`, r`$(2^3)^2 = 2^6$`],
            ["Potência de um produto", r`$(a b)^n = a^n b^n$`, r`$(2x)^3 = 8x^3$`],
            ["Potência de uma divisão", r`$\left(\dfrac{a}{b}\right)^n = \dfrac{a^n}{b^n}$`, r`$\left(\dfrac{x}{3}\right)^2 = \dfrac{x^2}{9}$`],
          ],
        },
        {
          tipo: "exemplo",
          enunciado: r`Simplifique $\dfrac{2^5 \cdot 2^{-2}}{2^4}$.`,
          passos: [
            r`No numerador, mesma base: soma os expoentes. $2^5 \cdot 2^{-2} = 2^{5 + (-2)} = 2^3$.`,
            r`Na divisão, subtrai: $\dfrac{2^3}{2^4} = 2^{3-4} = 2^{-1}$.`,
            r`Expoente negativo inverte: $2^{-1} = \frac{1}{2}$.`,
          ],
          resposta: r`$\frac{1}{2}$`,
        },
        {
          tipo: "atencao",
          titulo: "Erros clássicos",
          texto: r`$(a+b)^2$ **não** é $a^2 + b^2$: a potência não se distribui na soma. O certo é $(a+b)^2 = a^2 + 2ab + b^2$.
Também não confunda $(2^3)^2 = 2^6$ com $2^{3^2} = 2^9$: no segundo caso, calcula-se primeiro o expoente de cima.`,
        },
      ],
    },
    {
      id: "fracionario",
      titulo: "Expoente fracionário",
      blocos: [
        {
          tipo: "texto",
          texto: r`Um expoente em forma de fração é uma raiz disfarçada: o denominador vira o índice da raiz e o numerador continua como expoente.`,
        },
        { tipo: "formula", tex: r`a^{\frac{m}{n}} = \sqrt[n]{a^m} = \left(\sqrt[n]{a}\right)^m` },
        {
          tipo: "exemplo",
          enunciado: r`Calcule $8^{\frac{2}{3}}$.`,
          passos: [
            r`O denominador $3$ indica raiz cúbica: $8^{\frac{2}{3}} = \left(\sqrt[3]{8}\right)^2$.`,
            r`Tirar a raiz primeiro deixa a conta menor: $\sqrt[3]{8} = 2$.`,
            r`Depois eleve ao numerador: $2^2 = 4$.`,
          ],
          resposta: r`$4$`,
        },
      ],
    },
    {
      id: "notacao-cientifica",
      titulo: "Aplicação: notação científica",
      blocos: [
        {
          tipo: "texto",
          texto: r`Em física e química aparecem números muito grandes ou muito pequenos. A notação científica escreve esses números como um valor entre 1 e 10 multiplicado por uma potência de 10.`,
        },
        {
          tipo: "tabela",
          cabecalho: ["Número", "Notação científica"],
          linhas: [
            [r`$300\,000\,000$ m/s (velocidade da luz)`, r`$3 \times 10^{8}$ m/s`],
            [r`$0{,}000\,001$ m (1 micrômetro)`, r`$1 \times 10^{-6}$ m`],
            [r`$45\,000$`, r`$4{,}5 \times 10^{4}$`],
          ],
        },
        {
          tipo: "texto",
          texto: r`Para multiplicar, use a propriedade do produto nas potências de 10: $(2 \times 10^3)(4 \times 10^5) = 8 \times 10^{8}$.`,
        },
      ],
    },
  ],
  revisao: [
    { tex: r`a^n = a \cdot a \cdots a`, texto: r`$n$ fatores iguais a $a$` },
    { tex: r`a^0 = 1`, texto: r`para $a \neq 0$` },
    { tex: r`a^{-n} = \frac{1}{a^n}`, texto: "expoente negativo inverte a base" },
    { tex: r`a^m \cdot a^n = a^{m+n}`, texto: "mesma base, multiplicando: soma os expoentes" },
    { tex: r`\frac{a^m}{a^n} = a^{m-n}`, texto: "mesma base, dividindo: subtrai" },
    { tex: r`(a^m)^n = a^{mn}`, texto: "potência de potência: multiplica" },
    { tex: r`a^{\frac{m}{n}} = \sqrt[n]{a^m}`, texto: "denominador vira índice da raiz" },
  ],
  exercicios: [
    {
      id: "pot-1",
      nivel: "basico",
      enunciado: r`Calcule $(-3)^4$.`,
      resposta: { tipo: "numero", valor: 81 },
      dica: r`Quatro fatores negativos: o sinal fica positivo ou negativo?`,
      resolucao: [r`$(-3)^4 = (-3)(-3)(-3)(-3)$.`, r`São 4 fatores negativos (número par), então o resultado é positivo: $3^4 = 81$.`],
    },
    {
      id: "pot-2",
      nivel: "basico",
      enunciado: r`Calcule $-3^4$.`,
      resposta: { tipo: "numero", valor: -81 },
      dica: r`Sem parênteses, o expoente vale só para o $3$.`,
      resolucao: [r`O expoente atinge apenas o $3$: $-3^4 = -(3^4)$.`, r`$3^4 = 81$, então $-3^4 = -81$.`],
    },
    {
      id: "pot-3",
      nivel: "basico",
      enunciado: r`Calcule $5^0 + 2^{-1}$.`,
      resposta: { tipo: "numero", valor: 1.5 },
      dica: r`Todo número (diferente de zero) elevado a zero dá $1$. E $2^{-1}$ inverte o $2$.`,
      resolucao: [r`$5^0 = 1$.`, r`$2^{-1} = \frac{1}{2}$.`, r`$1 + \frac{1}{2} = \frac{3}{2} = 1{,}5$.`],
    },
    {
      id: "pot-4",
      nivel: "intermediario",
      enunciado: r`Simplifique e calcule $\dfrac{3^7 \cdot 3^{-2}}{3^3}$.`,
      resposta: { tipo: "numero", valor: 9 },
      dica: "Resolva tudo nos expoentes antes de fazer qualquer multiplicação.",
      resolucao: [r`Numerador: $3^{7 + (-2)} = 3^5$.`, r`Divisão: $\dfrac{3^5}{3^3} = 3^{5-3} = 3^2$.`, r`$3^2 = 9$.`],
    },
    {
      id: "pot-5",
      nivel: "intermediario",
      enunciado: r`Calcule $\left(\frac{2}{5}\right)^{-2}$.`,
      resposta: { tipo: "numero", valor: 6.25 },
      dica: "Primeiro inverta a fração, depois eleve ao quadrado.",
      resolucao: [r`$\left(\frac{2}{5}\right)^{-2} = \left(\frac{5}{2}\right)^{2}$.`, r`$\frac{5^2}{2^2} = \frac{25}{4} = 6{,}25$.`],
    },
    {
      id: "pot-6",
      nivel: "intermediario",
      enunciado: r`Calcule $27^{\frac{2}{3}}$.`,
      resposta: { tipo: "numero", valor: 9 },
      dica: r`O denominador $3$ indica raiz cúbica. Quanto é $\sqrt[3]{27}$?`,
      resolucao: [r`$27^{\frac{2}{3}} = \left(\sqrt[3]{27}\right)^2$.`, r`$\sqrt[3]{27} = 3$, porque $3^3 = 27$.`, r`$3^2 = 9$.`],
    },
    {
      id: "pot-7",
      nivel: "intermediario",
      enunciado: "Qual destas igualdades é sempre verdadeira?",
      resposta: {
        tipo: "opcoes",
        opcoes: [r`$(a+b)^2 = a^2 + b^2$`, r`$(a^3)^2 = a^5$`, r`$a^3 \cdot a^4 = a^7$`, r`$\dfrac{a^6}{a^2} = a^3$`],
        correta: 2,
      },
      dica: "Teste cada uma com um número pequeno, como $a = 2$ e $b = 1$.",
      resolucao: [
        r`$(a+b)^2 = a^2 + 2ab + b^2$, então a primeira é falsa.`,
        r`$(a^3)^2 = a^{3 \cdot 2} = a^6$, não $a^5$.`,
        r`$a^3 \cdot a^4 = a^{3+4} = a^7$. Verdadeira.`,
        r`$\dfrac{a^6}{a^2} = a^{6-2} = a^4$, não $a^3$.`,
      ],
    },
    {
      id: "pot-8",
      nivel: "desafio",
      enunciado: r`Se $2^x = 32$, quanto vale $4^{x-1}$?`,
      resposta: { tipo: "numero", valor: 256 },
      dica: r`Descubra $x$ escrevendo $32$ como potência de $2$.`,
      resolucao: [r`$32 = 2^5$, então $x = 5$.`, r`$4^{x-1} = 4^{4}$.`, r`$4^4 = 256$.`],
    },
    {
      id: "pot-9",
      nivel: "desafio",
      enunciado: r`Calcule $\dfrac{2^{10} + 2^{10}}{2^{9}}$ sem calcular $2^{10}$.`,
      resposta: { tipo: "numero", valor: 4 },
      dica: r`Somar duas parcelas iguais é o mesmo que multiplicar por $2$.`,
      resolucao: [r`$2^{10} + 2^{10} = 2 \cdot 2^{10} = 2^{11}$.`, r`$\dfrac{2^{11}}{2^9} = 2^{11-9} = 2^2 = 4$.`],
    },
  ],
};
