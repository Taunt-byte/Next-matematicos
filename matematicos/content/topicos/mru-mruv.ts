import type { Topico } from "../tipos";

const r = String.raw;

export const mruMruv: Topico = {
  slug: "mru-mruv",
  area: "fisica",
  titulo: "Movimento uniforme e uniformemente variado",
  resumo: "Velocidade média, MRU, aceleração, as três equações do MRUV e queda livre, com um roteiro para escolher a equação certa.",
  minutos: 35,
  prerequisitos: ["potenciacao"],
  objetivos: [
    "converter km/h e m/s sem pensar duas vezes",
    r`montar a função horária $s = s_0 + vt$ e resolver problemas de encontro`,
    "usar as três equações do MRUV e saber qual escolher",
    "tratar queda livre como um MRUV",
  ],
  secoes: [
    {
      id: "grandezas",
      titulo: "Posição, deslocamento e velocidade",
      blocos: [
        {
          tipo: "texto",
          texto: r`Para descrever um movimento, escolhemos uma origem e um sentido positivo numa reta. A **posição** $s$ diz onde o corpo está; o **deslocamento** $\Delta s = s - s_0$ diz quanto ele mudou de lugar.`,
        },
        { tipo: "formula", tex: r`v_m = \frac{\Delta s}{\Delta t}`, legenda: "velocidade média: deslocamento dividido pelo intervalo de tempo" },
        {
          tipo: "texto",
          texto: r`No SI a velocidade é medida em m/s. Como $1 \text{ km/h} = \frac{1000 \text{ m}}{3600 \text{ s}} = \frac{1}{3{,}6} \text{ m/s}$:`,
        },
        { tipo: "equacao", tex: r`\text{km/h} \;\xrightarrow{\;\div\, 3{,}6\;}\; \text{m/s} \qquad \text{m/s} \;\xrightarrow{\;\times\, 3{,}6\;}\; \text{km/h}` },
        {
          tipo: "exemplo",
          enunciado: "Um carro está a 72 km/h. Qual é a velocidade em m/s?",
          passos: [r`$72 \div 3{,}6 = 20$.`],
          resposta: "20 m/s",
        },
      ],
    },
    {
      id: "mru",
      titulo: "Movimento uniforme (MRU)",
      blocos: [
        {
          tipo: "texto",
          texto: r`No MRU a velocidade é constante: o corpo percorre distâncias iguais em tempos iguais. A posição em cada instante é dada pela **função horária**:`,
        },
        { tipo: "formula", tex: r`s = s_0 + v\,t` },
        {
          tipo: "exemplo",
          enunciado: r`Um carro está em $s_0 = 10$ m e anda a $5$ m/s no sentido positivo. Onde ele está em $t = 4$ s?`,
          passos: [r`Função horária: $s = 10 + 5t$.`, r`Em $t = 4$: $s = 10 + 5 \cdot 4 = 30$.`],
          resposta: "30 m",
        },
        {
          tipo: "figura",
          id: "mru-grafico",
          legenda: r`No gráfico $s \times t$ do MRU, a posição é uma reta. A inclinação da reta é a velocidade: $v = \frac{\Delta s}{\Delta t} = \frac{20}{4} = 5$ m/s.`,
        },
        {
          tipo: "texto",
          texto: r`**Problemas de encontro:** escreva a função horária de cada corpo, iguale as posições ($s_A = s_B$) e resolva para $t$.`,
        },
      ],
    },
    {
      id: "aceleracao",
      titulo: "Aceleração",
      blocos: [
        {
          tipo: "texto",
          texto: r`Quando a velocidade muda, existe aceleração. Ela mede quanto a velocidade muda a cada segundo.`,
        },
        { tipo: "formula", tex: r`a = \frac{\Delta v}{\Delta t}`, legenda: "unidade no SI: m/s²" },
        {
          tipo: "exemplo",
          enunciado: "Um carro vai de 0 a 20 m/s em 5 s. Qual a aceleração média?",
          passos: [r`$a = \dfrac{20 - 0}{5} = 4$.`, r`A cada segundo, a velocidade aumenta $4$ m/s.`],
          resposta: "4 m/s²",
        },
      ],
    },
    {
      id: "mruv",
      titulo: "Movimento uniformemente variado (MRUV)",
      blocos: [
        {
          tipo: "texto",
          texto: r`No MRUV a aceleração é constante. Três equações descrevem tudo:`,
        },
        { tipo: "formula", tex: r`v = v_0 + a\,t`, legenda: "velocidade em função do tempo" },
        { tipo: "formula", tex: r`s = s_0 + v_0\,t + \frac{a\,t^2}{2}`, legenda: "posição em função do tempo" },
        { tipo: "formula", tex: r`v^2 = v_0^2 + 2\,a\,\Delta s`, legenda: "equação de Torricelli: não usa o tempo" },
        { tipo: "figura", id: "mruv-grafico", legenda: r`No MRUV, $v \times t$ é uma reta e $s \times t$ é uma parábola.` },
        {
          tipo: "exemplo",
          enunciado: r`Um carro parte do repouso com aceleração de $2$ m/s². Qual a velocidade e quanto ele andou após $6$ s?`,
          passos: [
            r`"Parte do repouso" significa $v_0 = 0$.`,
            r`$v = 0 + 2 \cdot 6 = 12$ m/s.`,
            r`$\Delta s = 0 \cdot 6 + \dfrac{2 \cdot 6^2}{2} = 36$ m.`,
          ],
          resposta: "12 m/s e 36 m",
        },
        {
          tipo: "exemplo",
          titulo: "de frenagem (Torricelli)",
          enunciado: r`Um carro a $20$ m/s freia e para em $40$ m. Qual foi a aceleração?`,
          passos: [
            r`Não sabemos o tempo e ele não foi pedido: use Torricelli.`,
            r`Parou, então $v = 0$: $0^2 = 20^2 + 2 \cdot a \cdot 40$.`,
            r`$0 = 400 + 80a \Rightarrow a = -5$ m/s².`,
          ],
          resposta: r`$-5$ m/s² (o sinal negativo indica que o carro está freando)`,
        },
        {
          tipo: "atencao",
          titulo: "Sinais e unidades",
          texto: r`Se o corpo anda no sentido positivo e está freando, a aceleração é **negativa**. E converta tudo para o SI (m, s, m/s) **antes** de substituir: misturar km/h com metros é o erro mais comum nesses problemas.`,
        },
      ],
    },
    {
      id: "escolher",
      titulo: "Qual equação usar?",
      blocos: [
        {
          tipo: "texto",
          texto: "Liste o que o problema deu e o que ele pede. A grandeza que não aparece em nenhum dos dois indica a equação:",
        },
        {
          tipo: "tabela",
          cabecalho: ["Não aparece no problema", "Use"],
          linhas: [
            [r`deslocamento $\Delta s$`, r`$v = v_0 + a t$`],
            [r`velocidade final $v$`, r`$s = s_0 + v_0 t + \frac{a t^2}{2}$`],
            [r`tempo $t$`, r`$v^2 = v_0^2 + 2 a \Delta s$`],
          ],
        },
      ],
    },
    {
      id: "queda-livre",
      titulo: "Queda livre",
      blocos: [
        {
          tipo: "texto",
          texto: r`Sem resistência do ar, todo corpo perto da superfície da Terra cai com a mesma aceleração, $g \approx 10$ m/s². Queda livre é um MRUV com $a = g$. Adotando o sentido para baixo como positivo e partindo do repouso:`,
        },
        { tipo: "formula", tex: r`h = \frac{g\,t^2}{2} \qquad v = g\,t` },
        {
          tipo: "exemplo",
          enunciado: r`Uma pedra é solta de $45$ m de altura. Quanto tempo leva até o chão, e com que velocidade chega?`,
          passos: [
            r`$45 = \dfrac{10\, t^2}{2} = 5t^2 \Rightarrow t^2 = 9 \Rightarrow t = 3$ s.`,
            r`$v = 10 \cdot 3 = 30$ m/s.`,
          ],
          resposta: "3 s e 30 m/s",
        },
      ],
    },
  ],
  revisao: [
    { tex: r`v_m = \frac{\Delta s}{\Delta t}`, texto: "velocidade média" },
    { tex: r`\text{km/h} \div 3{,}6 = \text{m/s}`, texto: "conversão de velocidade" },
    { tex: r`s = s_0 + v t`, texto: "MRU" },
    { tex: r`v = v_0 + a t`, texto: "MRUV, sem deslocamento" },
    { tex: r`s = s_0 + v_0 t + \tfrac{a t^2}{2}`, texto: "MRUV, sem velocidade final" },
    { tex: r`v^2 = v_0^2 + 2 a \Delta s`, texto: "Torricelli, sem tempo" },
  ],
  exercicios: [
    {
      id: "mov-1",
      nivel: "basico",
      enunciado: "Converta 108 km/h para m/s.",
      resposta: { tipo: "numero", valor: 30, unidade: "m/s" },
      dica: r`De km/h para m/s, divida por $3{,}6$.`,
      resolucao: [r`$108 \div 3{,}6 = 30$ m/s.`],
    },
    {
      id: "mov-2",
      nivel: "basico",
      enunciado: "Um ciclista percorre 1200 m em 4 minutos. Qual a velocidade média em m/s?",
      resposta: { tipo: "numero", valor: 5, unidade: "m/s" },
      dica: "Passe o tempo para segundos primeiro.",
      resolucao: [r`$4$ min $= 240$ s.`, r`$v_m = \dfrac{1200}{240} = 5$ m/s.`],
    },
    {
      id: "mov-3",
      nivel: "basico",
      enunciado: r`Um corpo em MRU tem função horária $s = 20 + 3t$ (SI). Qual a posição em $t = 10$ s?`,
      resposta: { tipo: "numero", valor: 50, unidade: "m" },
      resolucao: [r`$s = 20 + 3 \cdot 10 = 50$ m.`],
    },
    {
      id: "mov-4",
      nivel: "intermediario",
      enunciado: r`O carro A está em $s = 0$ a $20$ m/s. O carro B está em $s = 300$ m a $10$ m/s, no mesmo sentido. Em quanto tempo A alcança B?`,
      resposta: { tipo: "numero", valor: 30, unidade: "s" },
      dica: r`Escreva $s_A$ e $s_B$ e iguale.`,
      resolucao: [r`$s_A = 20t$ e $s_B = 300 + 10t$.`, r`$20t = 300 + 10t \Rightarrow 10t = 300 \Rightarrow t = 30$ s.`],
    },
    {
      id: "mov-5",
      nivel: "intermediario",
      enunciado: r`Um carro parte do repouso com aceleração de $3$ m/s². Qual a velocidade após $8$ s?`,
      resposta: { tipo: "numero", valor: 24, unidade: "m/s" },
      resolucao: [r`$v = v_0 + at = 0 + 3 \cdot 8 = 24$ m/s.`],
    },
    {
      id: "mov-6",
      nivel: "intermediario",
      enunciado: r`No exercício anterior, quantos metros o carro percorreu nesses $8$ s?`,
      resposta: { tipo: "numero", valor: 96, unidade: "m" },
      dica: "O tempo é conhecido e a velocidade inicial é zero.",
      resolucao: [r`$\Delta s = v_0 t + \dfrac{a t^2}{2} = 0 + \dfrac{3 \cdot 64}{2} = 96$ m.`],
    },
    {
      id: "mov-7",
      nivel: "intermediario",
      enunciado: r`Uma moto a $30$ m/s freia com aceleração de $-6$ m/s² até parar. Que distância ela percorre freando?`,
      resposta: { tipo: "numero", valor: 75, unidade: "m" },
      dica: "O tempo não foi dado nem pedido.",
      resolucao: [r`Torricelli com $v = 0$: $0 = 30^2 + 2(-6)\Delta s$.`, r`$0 = 900 - 12\Delta s \Rightarrow \Delta s = 75$ m.`],
    },
    {
      id: "mov-8",
      nivel: "intermediario",
      enunciado: r`Num gráfico $s \times t$ de um MRU, a inclinação da reta representa:`,
      resposta: { tipo: "opcoes", opcoes: ["a posição inicial", "a velocidade", "a aceleração", "o tempo total"], correta: 1 },
      resolucao: [
        r`A inclinação é $\dfrac{\Delta s}{\Delta t}$, que é exatamente a velocidade.`,
        r`A posição inicial é onde a reta corta o eixo $s$, e no MRU a aceleração é zero.`,
      ],
    },
    {
      id: "mov-9",
      nivel: "desafio",
      enunciado: r`Uma pedra é solta de uma altura de $80$ m. Quanto tempo leva até o chão? (Use $g = 10$ m/s².)`,
      resposta: { tipo: "numero", valor: 4, unidade: "s" },
      resolucao: [r`$80 = \dfrac{10\,t^2}{2} = 5t^2$.`, r`$t^2 = 16 \Rightarrow t = 4$ s.`],
    },
    {
      id: "mov-10",
      nivel: "desafio",
      enunciado: r`Um motorista a $72$ km/h vê um obstáculo. Ele leva $0{,}5$ s para reagir (sem frear) e depois freia com $5$ m/s². Qual a distância total até parar?`,
      resposta: { tipo: "numero", valor: 50, unidade: "m" },
      dica: "Divida em duas partes: o tempo de reação é MRU, a frenagem é MRUV.",
      resolucao: [
        r`$72$ km/h $= 20$ m/s.`,
        r`Reação (MRU): $20 \cdot 0{,}5 = 10$ m.`,
        r`Frenagem (Torricelli): $0 = 20^2 - 2 \cdot 5 \cdot \Delta s \Rightarrow \Delta s = 40$ m.`,
        r`Total: $10 + 40 = 50$ m.`,
      ],
    },
  ],
};
