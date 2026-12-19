// Saca el "refresh token" de tu cuenta de Spotify (la llave que usa el Worker).
// Se ejecuta UNA vez (y otra cada 6 meses, cuando Spotify la caduca):
//
//   npm run spotify:token
//
// Te pide el Client ID y el Client Secret de tu app de Spotify, abre el navegador,
// entras con tu cuenta, aceptas, y la llave aparece aquí en la terminal.
// No guarda nada en ningún archivo ni lo manda a ningún sitio que no sea Spotify.

import http from 'node:http';
import { randomBytes } from 'node:crypto';
import { exec } from 'node:child_process';
import { createInterface } from 'node:readline/promises';
import { stdin, stdout, platform } from 'node:process';

const PUERTO = 8888;
const REDIRECT_URI = `http://127.0.0.1:${PUERTO}/callback`;
// Solo permisos de lectura: lo que suena ahora y lo último que escuchaste.
const PERMISOS = 'user-read-currently-playing user-read-recently-played';
const TOKEN_URL = process.env.SPOTIFY_TOKEN_URL ?? 'https://accounts.spotify.com/api/token';

const rl = createInterface({ input: stdin, output: stdout });
console.log('\n🎧 Llave de Spotify para el portfolio\n');
console.log(`Antes de seguir, en tu app de developer.spotify.com/dashboard tiene que estar este Redirect URI:\n  ${REDIRECT_URI}\n`);
const clientId = (process.env.SPOTIFY_CLIENT_ID ?? (await rl.question('Client ID: '))).trim();
const clientSecret = (process.env.SPOTIFY_CLIENT_SECRET ?? (await rl.question('Client Secret: '))).trim();
rl.close();

if (!clientId || !clientSecret) {
  console.error('\n❌ Faltan el Client ID o el Client Secret.');
  process.exit(1);
}

const state = randomBytes(16).toString('hex');
const authUrl =
  'https://accounts.spotify.com/authorize?' +
  new URLSearchParams({
    response_type: 'code',
    client_id: clientId,
    scope: PERMISOS,
    redirect_uri: REDIRECT_URI,
    state,
  });

const responder = (res, codigo, titulo, texto) => {
  res.writeHead(codigo, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(
    `<!doctype html><meta charset="utf-8"><title>${titulo}</title>` +
      `<body style="font-family:system-ui;background:#070b16;color:#e7ecf8;display:grid;place-items:center;height:100vh;margin:0">` +
      `<div style="text-align:center"><h1>${titulo}</h1><p>${texto}</p></div></body>`,
  );
};

const servidor = http.createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', REDIRECT_URI);
  if (url.pathname !== '/callback') return responder(res, 404, 'No encontrado', '');

  const error = url.searchParams.get('error');
  if (error) {
    responder(res, 400, 'Cancelado', 'No se ha dado permiso. Puedes cerrar esta pestaña.');
    console.error(`\n❌ Spotify devolvió: ${error}`);
    return terminar(1);
  }
  if (url.searchParams.get('state') !== state) {
    responder(res, 400, 'Algo no cuadra', 'La respuesta no coincide con la petición. Vuelve a intentarlo.');
    console.error('\n❌ El "state" no coincide. Vuelve a ejecutar el script.');
    return terminar(1);
  }

  try {
    const r = await fetch(TOKEN_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: 'Basic ' + Buffer.from(`${clientId}:${clientSecret}`).toString('base64'),
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        code: url.searchParams.get('code') ?? '',
        redirect_uri: REDIRECT_URI,
      }),
    });
    const datos = await r.json();
    if (!r.ok || !datos.refresh_token) throw new Error(datos.error_description ?? datos.error ?? `HTTP ${r.status}`);

    responder(res, 200, '¡Listo!', 'Ya puedes cerrar esta pestaña y volver a la terminal.');
    console.log('\n✅ Tu refresh token (guárdalo como secreto SPOTIFY_REFRESH_TOKEN en Cloudflare):\n');
    console.log(datos.refresh_token);
    console.log('\nNo lo pegues en ningún chat ni lo subas a GitHub: es como una contraseña.\n');
    terminar(0);
  } catch (e) {
    responder(res, 500, 'Error', 'No se pudo conseguir la llave. Mira la terminal.');
    console.error(`\n❌ No se pudo conseguir la llave: ${e instanceof Error ? e.message : e}`);
    console.error('   Revisa que el Client ID, el Client Secret y el Redirect URI estén bien.');
    terminar(1);
  }
});

function terminar(codigo) {
  setTimeout(() => {
    servidor.close();
    process.exit(codigo);
  }, 300);
}

servidor.listen(PUERTO, '127.0.0.1', () => {
  console.log('\nAbriendo el navegador para que entres con Spotify...');
  console.log(`Si no se abre solo, copia esto en el navegador:\n\n${authUrl}\n`);
  const abrir = platform === 'win32' ? `start "" "${authUrl}"` : platform === 'darwin' ? `open "${authUrl}"` : `xdg-open "${authUrl}"`;
  if (!process.env.NO_ABRIR) exec(abrir, () => {});
});
