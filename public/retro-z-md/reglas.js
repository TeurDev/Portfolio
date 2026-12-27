// Reglas de Retro Z-MD, sin nada de dibujo. Son las mismas que las del main.cpp original:
// https://github.com/TeurDev/Retro-Z-MD
// Partida: { Al, An, nivel, meta, turno, fin, yo:{i,j}, z:[], m:[], t:[] }   (i = fila, j = columna)
const Reglas = (() => {
  const azar = n => Math.floor(Math.random() * n);
  const en = (lista, i, j) => lista.findIndex(o => o.i === i && o.j === j);
  const libre = (g, i, j) => !(g.yo.i === i && g.yo.j === j) && en(g.z, i, j) < 0 && en(g.m, i, j) < 0 && en(g.t, i, j) < 0;

  // 5% de zombis, 10% de minas y 1% de portales
  const cuantos = (Al, An) => ({ z: Math.max(1, Math.floor(Al * An * 0.05)), m: Math.floor(Al * An * 0.1), t: Math.max(1, Math.floor(Al * An * 0.01)) });

  // meta: turnos que hay que aguantar (0 = acabar con todos)
  function nueva({ Al, An, nivel, meta = 0, n = cuantos(Al, An) }) {
    const g = { Al, An, nivel, meta, turno: 0, fin: null, yo: { i: azar(Al), j: azar(An) }, z: [], m: [], t: [], alEmpezar: n.z };
    const pon = (lista, cuantos, lejos) => {
      for (let k = 0, intentos = 0; k < cuantos;) {
        const i = azar(Al), j = azar(An), d = Math.max(Math.abs(i - g.yo.i), Math.abs(j - g.yo.j));
        // los zombis no empiezan pegados a ti, salvo que no haya otro sitio
        if (!libre(g, i, j) || (d <= lejos && intentos++ < 400)) continue;
        lista.push({ i, j, id: k++ });
      }
    };
    pon(g.z, n.z, 3); pon(g.m, n.m, 0); pon(g.t, n.t, 0);
    return g;
  }

  // Un turno: primero tú y después los zombis. (0,0) es esperar. Devuelve lo que ha pasado, para animarlo.
  function turno(g, di, dj) {
    const ev = { de: { ...g.yo }, a: { ...g.yo }, tp: null, z: [], explota: [], rotos: [], heExplotado: false };
    g.turno++;
    const i = g.yo.i + di, j = g.yo.j + dj;
    if ((di || dj) && i >= 0 && j >= 0 && i < g.Al && j < g.An) {
      ev.a = { i, j };
      const mina = en(g.m, i, j);
      if (en(g.z, i, j) >= 0) { g.yo = { i, j }; g.fin = 'comido'; }
      else if (mina >= 0) { g.m.splice(mina, 1); g.yo = { i, j }; g.fin = 'mina'; ev.heExplotado = true; }
      else if (en(g.t, i, j) >= 0) {
        let a, b; do { a = azar(g.Al); b = azar(g.An); } while (!libre(g, a, b));
        g.yo = { i: a, j: b }; ev.tp = { i: a, j: b };
      } else g.yo = { i, j };
    }
    const muertos = new Set();
    for (const z of [...g.z].sort((a, b) => a.i - b.i || a.j - b.j)) {
      if (muertos.has(z)) continue;
      const e = { id: z.id, de: { i: z.i, j: z.j }, a: { i: z.i, j: z.j } }; ev.z.push(e);
      if (g.fin || azar(100) >= g.nivel * 10) continue; // el nivel es la probabilidad de moverse
      const a = z.i + Math.sign(g.yo.i - z.i), b = z.j + Math.sign(g.yo.j - z.j);
      e.a = { i: a, j: b };
      const mi = en(g.m, a, b), otro = g.z.find(o => o !== z && !muertos.has(o) && o.i === a && o.j === b), ti = en(g.t, a, b);
      if (mi >= 0) { g.m.splice(mi, 1); muertos.add(z); ev.explota.push({ i: a, j: b }); continue; }
      if (otro) { muertos.add(otro); if (!ev.z.some(x => x.id === otro.id)) ev.z.push({ id: otro.id, de: { i: a, j: b }, a: { i: a, j: b } }); }
      if (ti >= 0) { g.t.splice(ti, 1); ev.rotos.push({ i: a, j: b }); }
      z.i = a; z.j = b;
      if (a === g.yo.i && b === g.yo.j) g.fin = 'comido';
    }
    g.z = g.z.filter(z => !muertos.has(z));
    if (!g.fin && (!g.z.length || (g.meta && g.turno >= g.meta))) g.fin = 'ganas';
    return ev;
  }
  return { nueva, turno, cuantos };
})();
