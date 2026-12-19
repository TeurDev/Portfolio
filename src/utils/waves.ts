// Matemáticas de las olas del inicio. Lo usan Hero.astro (para dibujar la forma
// inicial) y su <script> (para animarlas). Si quieres más o menos movimiento:
//  - amp / amp2: altura de cada ola
//  - sp: velocidad con la que se desplaza
//  - sw / ws: cuánto sube y baja entera, y a qué ritmo
//  - push: cuánto se hunde al pasar el ratón (la reacción al ratón está en Waves.astro)
export const W = 1440;
export const H = 400;
export const N = 41; // puntos por ola (más = más suave, pero más trabajo)

export type Layer = {
  base: number;
  amp: number;
  k: number;
  amp2: number;
  k2: number;
  ph: number;
  sp: number;
  sw: number;
  ws: number;
  push: number;
};

export const LAYERS: Layer[] = [
  { base: 150, amp: 46, k: 1, amp2: 20, k2: 2, ph: 0.0, sp: 0.42, sw: 12, ws: 0.35, push: 60 },
  { base: 200, amp: 40, k: 2, amp2: 16, k2: 3, ph: 1.3, sp: -0.36, sw: 10, ws: 0.42, push: 75 },
  { base: 248, amp: 34, k: 1, amp2: 16, k2: 3, ph: 2.4, sp: 0.55, sw: 10, ws: 0.3, push: 90 },
  { base: 294, amp: 28, k: 2, amp2: 12, k2: 4, ph: 0.7, sp: -0.5, sw: 8, ws: 0.47, push: 100 },
  { base: 338, amp: 20, k: 2, amp2: 10, k2: 3, ph: 3.1, sp: 0.66, sw: 6, ws: 0.38, push: 110 },
];

export function baseY(l: Layer, x: number, t: number): number {
  return (
    l.base +
    l.sw * Math.sin(t * l.ws + l.ph) +
    l.amp * Math.sin((2 * Math.PI * l.k * x) / W + l.ph + l.sp * t) +
    l.amp2 * Math.sin((2 * Math.PI * l.k2 * x) / W + l.ph * 1.7 - l.sp * 1.3 * t)
  );
}

// Devuelve el atributo "d" de un <path> con curvas suaves (Catmull-Rom → Bézier).
export function wavePath(l: Layer, t: number, disp?: ArrayLike<number>): string {
  const step = W / (N - 1);
  const p: [number, number][] = [];
  for (let j = 0; j < N; j++) p.push([j * step, baseY(l, j * step, t) + (disp ? disp[j] : 0)]);
  let d = `M0 ${H} L0 ${p[0][1].toFixed(1)}`;
  for (let j = 0; j < N - 1; j++) {
    const p0 = p[Math.max(0, j - 1)];
    const p1 = p[j];
    const p2 = p[j + 1];
    const p3 = p[Math.min(N - 1, j + 2)];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return `${d} L${W} ${H} Z`;
}
