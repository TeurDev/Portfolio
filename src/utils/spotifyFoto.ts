// "Foto" de lo último que escuchaste, tomada al publicar la web.
// GitHub publica desde fuera de España, así que aquí los bloqueos del fútbol no afectan.
// Si un visitante no puede conectar con el Worker, el widget enseña esto como "Lo último que escuché".
// Se pide una sola vez por publicación (aunque el footer salga en todas las páginas).
import { musica } from '../data/musica';

export type FotoSpotify = {
  status: 'recent';
  playedAt: string;
  track: unknown;
  at: number;
};

let pedida: Promise<FotoSpotify | null> | null = null;

export function fotoSpotify(): Promise<FotoSpotify | null> {
  if (!musica.worker) return Promise.resolve(null);
  pedida ??= (async () => {
    try {
      const r = await fetch(musica.worker, { signal: AbortSignal.timeout(6000) });
      if (!r.ok) return null;
      const d = await r.json();
      if (!d?.track || !['playing', 'paused', 'recent'].includes(d.status)) return null;
      return {
        status: 'recent',
        playedAt: d.status === 'recent' && d.playedAt ? d.playedAt : new Date().toISOString(),
        track: d.track,
        at: 0,
      };
    } catch {
      return null; // sin conexión al publicar: no pasa nada, simplemente no hay foto
    }
  })();
  return pedida;
}
