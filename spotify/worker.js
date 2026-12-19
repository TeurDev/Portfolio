// Intermediario entre tu portfolio y Spotify. Se pega tal cual en un Worker de Cloudflare.
//
// Qué hace:
//  - Guarda en secreto tus credenciales (nunca llegan a la web).
//  - Pregunta a Spotify qué suena y devuelve solo lo que necesita el widget.
//  - Comparte la misma respuesta durante 30 s entre todos los visitantes (no gastas cupo de la API).
//  - Si Spotify le da una llave nueva al renovar, la apunta en KV para no perderla.
//
// Lo que tienes que configurar en Cloudflare (pasos en el README):
//  Secretos:  SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN
//  KV:        un espacio de KV enlazado con el nombre SPOTIFY_KV
//  Variable:  ALLOWED_ORIGINS (opcional) — webs que pueden leerlo, separadas por comas

const CACHE_MS = 30_000;
const ORIGENES_POR_DEFECTO = 'https://teurdev.github.io,http://localhost:4321,http://127.0.0.1:4321';
const TOKEN_URL = 'https://accounts.spotify.com/api/token';
const API = 'https://api.spotify.com/v1';

// Se mantienen en memoria mientras Cloudflare tenga el Worker "despierto"
let respuestaGuardada = null; // { at, body }
let acceso = null; // { token, caduca }
let llaveRotada = null; // { base, token }

class Reautorizar extends Error {}

export default {
  async fetch(request, env) {
    const cors = cabecerasCors(request, env);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (request.method !== 'GET') return new Response('Método no permitido', { status: 405, headers: cors });

    const ahora = Date.now();
    if (respuestaGuardada && ahora - respuestaGuardada.at < CACHE_MS) {
      return json(respuestaGuardada.body, cors);
    }

    let body;
    try {
      body = await queSuena(env);
    } catch (e) {
      if (e instanceof Reautorizar) {
        console.log('La llave de Spotify ha caducado: vuelve a ejecutar "npm run spotify:token".');
        body = { status: 'reauth' };
      } else {
        console.log('Error hablando con Spotify:', e instanceof Error ? e.message : e);
        // Si falla, mejor enseñar lo último que sabíamos que nada
        if (respuestaGuardada) return json(respuestaGuardada.body, cors);
        body = { status: 'error' };
      }
    }
    body.at = ahora;
    respuestaGuardada = { at: ahora, body };
    return json(body, cors);
  },
};

async function queSuena(env) {
  const token = await tokenDeAcceso(env);

  const r = await fetch(`${API}/me/player/currently-playing`, { headers: { Authorization: `Bearer ${token}` } });
  if (r.status === 401) {
    acceso = null;
    throw new Error('Token de acceso rechazado');
  }
  if (r.status === 200) {
    const d = await r.json();
    if (d?.item && d.currently_playing_type === 'track') {
      return {
        status: d.is_playing ? 'playing' : 'paused',
        progressMs: d.progress_ms ?? 0,
        track: cancion(d.item),
      };
    }
  } else if (r.status !== 204) {
    throw new Error(`currently-playing devolvió ${r.status}`);
  }

  // No suena nada: lo último que escuchaste
  const r2 = await fetch(`${API}/me/player/recently-played?limit=1`, { headers: { Authorization: `Bearer ${token}` } });
  if (!r2.ok) throw new Error(`recently-played devolvió ${r2.status}`);
  const d2 = await r2.json();
  const ultimo = d2?.items?.[0];
  if (!ultimo?.track) return { status: 'off' };
  return { status: 'recent', playedAt: ultimo.played_at, track: cancion(ultimo.track) };
}

// Solo lo que el widget necesita
function cancion(t) {
  const imagenes = [...(t.album?.images ?? [])].sort((a, b) => (a.width ?? 0) - (b.width ?? 0));
  const imagen = imagenes.find((i) => (i.width ?? 0) >= 128) ?? imagenes.at(-1);
  return {
    title: t.name,
    url: t.external_urls?.spotify ?? null,
    album: t.album?.name ?? '',
    image: imagen?.url ?? null,
    durationMs: t.duration_ms ?? 0,
    artists: (t.artists ?? []).map((a) => ({ name: a.name, url: a.external_urls?.spotify ?? null })),
  };
}

async function tokenDeAcceso(env) {
  if (acceso && Date.now() < acceso.caduca) return acceso.token;

  const llave = await llaveActual(env);
  const r = await fetch(TOKEN_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      Authorization: 'Basic ' + btoa(`${env.SPOTIFY_CLIENT_ID}:${env.SPOTIFY_CLIENT_SECRET}`),
    },
    body: new URLSearchParams({ grant_type: 'refresh_token', refresh_token: llave }),
  });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) {
    if (d.error === 'invalid_grant') throw new Reautorizar();
    throw new Error(`No se pudo renovar el token (${r.status} ${d.error ?? ''})`);
  }

  // Si Spotify da una llave nueva, la vieja deja de valer: hay que guardarla
  if (d.refresh_token && d.refresh_token !== llave) {
    llaveRotada = { base: env.SPOTIFY_REFRESH_TOKEN, token: d.refresh_token };
    if (env.SPOTIFY_KV) await env.SPOTIFY_KV.put('refresh_token', JSON.stringify(llaveRotada));
  }
  acceso = { token: d.access_token, caduca: Date.now() + ((d.expires_in ?? 3600) - 60) * 1000 };
  return acceso.token;
}

// La llave buena es la última que nos dio Spotify, salvo que hayas puesto una nueva en los secretos
async function llaveActual(env) {
  const base = env.SPOTIFY_REFRESH_TOKEN;
  if (llaveRotada?.base === base) return llaveRotada.token;
  if (env.SPOTIFY_KV) {
    const guardada = await env.SPOTIFY_KV.get('refresh_token', 'json');
    if (guardada?.base === base && guardada.token) {
      llaveRotada = guardada;
      return guardada.token;
    }
  }
  return base;
}

function cabecerasCors(request, env) {
  const permitidos = (env.ALLOWED_ORIGINS ?? ORIGENES_POR_DEFECTO).split(',').map((o) => o.trim());
  const origen = request.headers.get('Origin');
  const h = {
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
    'Cache-Control': 'public, max-age=15',
    Vary: 'Origin',
  };
  if (origen && permitidos.includes(origen)) h['Access-Control-Allow-Origin'] = origen;
  return h;
}

function json(body, headers) {
  return new Response(JSON.stringify(body), {
    headers: { ...headers, 'Content-Type': 'application/json; charset=utf-8' },
  });
}
