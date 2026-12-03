import type { FiguraId } from "@/content/tipos";

/*
 * Gráficos desenhados à mão em SVG. Cores vêm do tema:
 * eixos em text-suave, curva em text-caneta.
 */

type Escala = { x: (v: number) => number; y: (v: number) => number };

function escala(
  [x0, x1]: [number, number],
  [y0, y1]: [number, number],
  { esq, dir, topo, base }: { esq: number; dir: number; topo: number; base: number },
): Escala {
  return {
    x: (v) => esq + ((v - x0) / (x1 - x0)) * (dir - esq),
    y: (v) => base - ((v - y0) / (y1 - y0)) * (base - topo),
  };
}

function Eixos({ e, xs, ys, rx, ry }: { e: Escala; xs: [number, number]; ys: [number, number]; rx: string; ry: string }) {
  const ox = e.x(Math.max(xs[0], Math.min(0, xs[1])));
  const oy = e.y(Math.max(ys[0], Math.min(0, ys[1])));
  return (
    <g className="text-suave" stroke="currentColor" fill="currentColor" fontSize="12">
      <line x1={e.x(xs[0])} y1={oy} x2={e.x(xs[1])} y2={oy} strokeWidth="1.2" markerEnd="url(#seta)" />
      <line x1={ox} y1={e.y(ys[0])} x2={ox} y2={e.y(ys[1])} strokeWidth="1.2" markerEnd="url(#seta)" />
      <text x={e.x(xs[1])} y={oy + 18} textAnchor="end" stroke="none">
        {rx}
      </text>
      <text x={ox + 8} y={e.y(ys[1]) + 4} stroke="none">
        {ry}
      </text>
    </g>
  );
}

function Defs() {
  return (
    <defs>
      <marker id="seta" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M0,0 L10,5 L0,10 z" fill="currentColor" />
      </marker>
    </defs>
  );
}

function Tracejado({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="currentColor" strokeDasharray="4 4" strokeWidth="1" />;
}

function Buraco({ cx, cy }: { cx: number; cy: number }) {
  return <circle cx={cx} cy={cy} r="4.5" className="fill-folha" stroke="currentColor" strokeWidth="2" />;
}

function LimiteBuraco() {
  const xs: [number, number] = [-1.2, 3.4];
  const ys: [number, number] = [-0.6, 4.6];
  const e = escala(xs, ys, { esq: 20, dir: 330, topo: 14, base: 206 });
  return (
    <svg viewBox="0 0 340 220" role="img" aria-label="Reta y = x + 1 com um buraco no ponto (1, 2)" className="w-full max-w-md">
      <Defs />
      <Eixos e={e} xs={xs} ys={ys} rx="x" ry="y" />
      <g className="text-suave" fontSize="12">
        <Tracejado x1={e.x(1)} y1={e.y(2)} x2={e.x(1)} y2={e.y(0)} />
        <Tracejado x1={e.x(1)} y1={e.y(2)} x2={e.x(0)} y2={e.y(2)} />
        <text x={e.x(1)} y={e.y(0) + 16} textAnchor="middle" fill="currentColor">1</text>
        <text x={e.x(0) - 8} y={e.y(2) + 4} textAnchor="end" fill="currentColor">2</text>
      </g>
      <g className="text-caneta" stroke="currentColor">
        <line x1={e.x(-1)} y1={e.y(0)} x2={e.x(3)} y2={e.y(4)} strokeWidth="2.5" strokeLinecap="round" />
        <Buraco cx={e.x(1)} cy={e.y(2)} />
      </g>
    </svg>
  );
}

function LimiteLaterais() {
  const xs: [number, number] = [-3, 3];
  const ys: [number, number] = [-1.8, 1.8];
  const e = escala(xs, ys, { esq: 20, dir: 330, topo: 14, base: 206 });
  return (
    <svg viewBox="0 0 340 220" role="img" aria-label="Função que vale -1 para x negativo e 1 para x positivo" className="w-full max-w-md">
      <Defs />
      <Eixos e={e} xs={xs} ys={ys} rx="x" ry="y" />
      <g className="text-suave" fontSize="12" fill="currentColor">
        <text x={e.x(0) - 8} y={e.y(1) + 4} textAnchor="end">1</text>
        <text x={e.x(0) + 8} y={e.y(-1) + 4}>−1</text>
      </g>
      <g className="text-caneta" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
        <line x1={e.x(-2.8)} y1={e.y(-1)} x2={e.x(-0.07)} y2={e.y(-1)} />
        <line x1={e.x(0.07)} y1={e.y(1)} x2={e.x(2.8)} y2={e.y(1)} />
        <Buraco cx={e.x(0)} cy={e.y(-1)} />
        <Buraco cx={e.x(0)} cy={e.y(1)} />
      </g>
    </svg>
  );
}

function MruGrafico() {
  const xs: [number, number] = [0, 5.5];
  const ys: [number, number] = [0, 40];
  const e = escala(xs, ys, { esq: 40, dir: 330, topo: 14, base: 196 });
  const s = (t: number) => 10 + 5 * t;
  return (
    <svg viewBox="0 0 340 220" role="img" aria-label="Gráfico de posição por tempo: reta que sai de 10 metros e chega a 30 metros em 4 segundos" className="w-full max-w-md">
      <Defs />
      <Eixos e={e} xs={xs} ys={ys} rx="t (s)" ry="s (m)" />
      <g className="text-suave" fontSize="12" fill="currentColor">
        <Tracejado x1={e.x(0)} y1={e.y(s(0))} x2={e.x(4)} y2={e.y(s(0))} />
        <Tracejado x1={e.x(4)} y1={e.y(s(0))} x2={e.x(4)} y2={e.y(s(4))} />
        <Tracejado x1={e.x(4)} y1={e.y(0)} x2={e.x(4)} y2={e.y(s(0))} />
        <text x={e.x(0) - 8} y={e.y(10) + 4} textAnchor="end">10</text>
        <text x={e.x(0) - 8} y={e.y(30) + 4} textAnchor="end">30</text>
        <text x={e.x(4)} y={e.y(0) + 16} textAnchor="middle">4</text>
        <text x={e.x(2)} y={e.y(10) + 16} textAnchor="middle">Δt = 4 s</text>
        <text x={e.x(4) + 8} y={e.y(20) + 4}>Δs = 20 m</text>
      </g>
      <g className="text-suave">
        <Tracejado x1={e.x(0)} y1={e.y(30)} x2={e.x(4)} y2={e.y(30)} />
      </g>
      <line className="text-caneta" stroke="currentColor" x1={e.x(0)} y1={e.y(s(0))} x2={e.x(5.2)} y2={e.y(s(5.2))} strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

function MruvGrafico() {
  const a = 2;
  const caixaV = { esq: 34, dir: 200, topo: 30, base: 186 };
  const caixaS = { esq: 254, dir: 420, topo: 30, base: 186 };
  const ev = escala([0, 5.5], [0, 12], caixaV);
  const es = escala([0, 5.5], [0, 30], caixaS);
  const pontos = Array.from({ length: 41 }, (_, i) => {
    const t = (i / 40) * 5.2;
    return `${es.x(t).toFixed(1)},${es.y((a * t * t) / 2).toFixed(1)}`;
  }).join(" ");
  return (
    <svg viewBox="0 0 440 210" role="img" aria-label="Dois gráficos do MRUV: velocidade por tempo é uma reta; posição por tempo é uma parábola" className="w-full max-w-xl">
      <Defs />
      <g className="text-suave" fill="currentColor" fontSize="13">
        <text x={caixaV.esq} y="16">velocidade × tempo</text>
        <text x={caixaS.esq} y="16">posição × tempo</text>
      </g>
      <Eixos e={ev} xs={[0, 5.5]} ys={[0, 12]} rx="t" ry="v" />
      <Eixos e={es} xs={[0, 5.5]} ys={[0, 30]} rx="t" ry="s" />
      <g className="text-caneta" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round">
        <line x1={ev.x(0)} y1={ev.y(0)} x2={ev.x(5.2)} y2={ev.y(a * 5.2)} />
        <polyline points={pontos} />
      </g>
    </svg>
  );
}

const figuras: Record<FiguraId, () => JSX.Element> = {
  "limite-buraco": LimiteBuraco,
  "limite-laterais": LimiteLaterais,
  "mru-grafico": MruGrafico,
  "mruv-grafico": MruvGrafico,
};

export default function Figura({ id }: { id: FiguraId }) {
  const F = figuras[id];
  return <F />;
}
