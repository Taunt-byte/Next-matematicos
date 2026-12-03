# Matemáticos

Site para aprender matemática, física e outras exatas: explicações curtas, exemplos resolvidos passo a passo e exercícios que corrigem na hora.

Feito com Next.js 14 (App Router), TypeScript, Tailwind CSS e KaTeX.

## Telas

![Página inicial](../docs/prints/pagina-inicial.png)

| Página de um tópico | Explicação com tabela e fórmulas |
| --- | --- |
| ![Página do tópico Potenciação](../docs/prints/topico.png) | ![Explicação de expoente zero e negativo](../docs/prints/explicacao.png) |

| Tema escuro (quadro-negro) | Exercícios com correção na hora |
| --- | --- |
| ![Página de Limites no tema escuro](../docs/prints/tema-escuro.png) | ![Exercícios de MRU e MRUV](../docs/prints/exercicios.png) |

<img src="../docs/prints/celular.png" alt="Página inicial no celular" width="260">

## Rodando localmente

```bash
cd matematicos
npm install
npm run dev
```

Abra http://localhost:3000.

## Como o site está organizado

```
matematicos/
  content/
    index.ts            áreas e ordem dos tópicos
    tipos.ts            formato de um tópico (leia este primeiro)
    topicos/
      potenciacao.ts
      limites.ts
      mru-mruv.ts
  app/
    page.tsx            página inicial
    [area]/page.tsx     lista de tópicos de uma área
    [area]/[topico]/    página do tópico
    components/         exercício interativo, blocos de conteúdo, gráficos
  lib/
    tex.ts              converte $...$ em fórmula (KaTeX)
    progresso.ts        salva os exercícios resolvidos no navegador
```

O conteúdo fica separado do código. Para escrever uma matéria nova você só mexe em `content/`.

## Adicionando um tópico

1. Crie `content/topicos/meu-topico.ts` copiando um dos existentes.
2. Importe e coloque na lista `topicos` em `content/index.ts`. A ordem da lista é a ordem da trilha.
3. Pronto: a página aparece em `/<area>/<slug>`.

Cada tópico tem:

- **objetivos**: o que a pessoa vai conseguir fazer no final;
- **secoes**: a explicação, montada com blocos (`texto`, `formula`, `exemplo`, `atencao`, `tabela`, `figura`...);
- **revisao**: as fórmulas essenciais, para revisar antes da prova;
- **exercicios**: com nível (`basico`, `intermediario`, `desafio`), resposta, dica e resolução passo a passo.

### Escrevendo matemática

Em qualquer texto:

| Você escreve | Aparece |
| --- | --- |
| `$x^2$` | fórmula no meio do texto |
| `$$\frac{a}{b}$$` | fórmula em destaque |
| `**importante**` | negrito |

Escreva os textos com `` r`...` `` (é o `String.raw` do JavaScript) para não precisar dobrar as barras do LaTeX:

```ts
const r = String.raw;
{ tipo: "texto", texto: r`A derivada de $x^n$ é $n x^{n-1}$.` }
```

Só evite começar uma fórmula com `{` logo depois do `$`, porque `${` tem significado especial em template strings.

### Respostas dos exercícios

```ts
// número: aceita 1,5 · 1.5 · 3/2
resposta: { tipo: "numero", valor: 1.5 }
resposta: { tipo: "numero", valor: 1 / 6, tolerancia: 0.001 }   // aceita 0,167
resposta: { tipo: "numero", valor: 30, unidade: "m/s" }

// múltipla escolha (correta começa em 0)
resposta: { tipo: "opcoes", opcoes: ["0", "1", "não existe"], correta: 2 }
```

## Ideias para depois

- Mais tópicos: frações, equações do 1º e 2º grau, funções, derivadas, integrais, leis de Newton.
- Busca de tópicos.
- Contas de usuário para guardar o progresso entre dispositivos.
