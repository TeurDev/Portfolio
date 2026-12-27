# Portfolio Teur DEV

Web personal hecha con [Astro](https://astro.build). Se publica sola en GitHub Pages:
https://teurdev.github.io/Portfolio/

---

## 1. Lo que necesitas instalar (una sola vez)

- **Node.js 24** (versión LTS) desde https://nodejs.org. Astro 7 necesita como mínimo la 22.23.
  Para comprobarlo, abre una terminal y escribe `node -v`.
- **Git**, que ya lo tienes.

## 2. Cambiar tu repo a esta versión (una sola vez)

1. Guarda la versión antigua en una rama, por si quieres volver a verla:
   ```bash
   git checkout main
   git checkout -b version-vanilla
   git push -u origin version-vanilla
   git checkout main
   ```
2. En la carpeta del repo, **borra todo menos la carpeta oculta `.git`**
   (el `index.html` viejo, `src/`, `dist/`, `node_modules/`, `package.json`, `.github/`...).
3. Copia dentro **todo el contenido de este zip**, incluidas las carpetas ocultas `.github`
   y los archivos `.gitignore` y `.nvmrc`.
4. Instala y arranca:
   ```bash
   npm install
   npm run dev
   ```
   Abre http://localhost:4321/Portfolio/ y verás la web. Cada vez que guardes un archivo,
   la página se actualiza sola.
5. En GitHub, entra en tu repo → **Settings → Pages → Source** y elige **GitHub Actions**.
6. Sube los cambios:
   ```bash
   git add .
   git commit -m "Nueva versión del portfolio con Astro"
   git push
   ```
   En la pestaña **Actions** verás cómo se publica. Cuando salga en verde (1-2 minutos), la web ya está actualizada.

## 3. Cosas que tienes que rellenar

Busca `TODO` en el proyecto (en VS Code: `Ctrl + Shift + F`). Son estas:

- `src/data/site.ts` → `busco`: qué buscas ahora (por ejemplo, prácticas).
- `src/content/proyectos/doorsentinel.md` → tu papel en el proyecto y "qué aprendí".
- Capturas de DoorSentinel: guárdalas en `public/img/proyectos/doorsentinel/` y descomenta `capturas`.

## 4. El día a día

### Añadir un proyecto
1. Copia `src/content/proyectos/_plantilla.md` y renómbralo sin la barra baja, por ejemplo `mi-app.md`.
2. Rellena los campos. El nombre del archivo será la dirección: `/Portfolio/proyectos/mi-app/`.
3. Guarda su logo en `public/img/proyectos/`.
4. Si quieres que salga en el inicio, pon `destacado: true` (máximo 4) y ajusta `orden`.
   El destacado con el `orden` más bajo sale en grande; los otros tres, en pequeño (portada o logo, y nombre).

La página del proyecto, su tarjeta y los botones del filtro se crean solos.

### Añadir fotos a un proyecto
Cada proyecto puede tener fotos o capturas; los que no tengan, simplemente no muestran esa sección.
1. Guarda las imágenes en `public/img/proyectos/nombre-del-proyecto/` (en `.png`, `.jpg` o `.webp`).
2. En su `.md`, añádelas en `capturas`:
   ```yaml
   capturas:
     - src: img/proyectos/doorsentinel/inicio.png
       alt: Pantalla de inicio de sesión   # descripción para quien no puede verla
       formato: movil                       # movil (vertical) o ancho (horizontal)
       pie: Así se entra en la app          # opcional, texto debajo de la foto
   ```
3. Al pulsar una foto se abre en grande y puedes pasar a la siguiente con las flechas.

Si además pones `portada: img/proyectos/mi-app/portada.jpg`, esa foto sale en las tarjetas
en vez del logo.

Mientras trabajas en local (`npm run dev`), los proyectos sin fotos muestran un recuadro
que te recuerda dónde ponerlas. Ese recuadro **no sale en la web publicada**.

Consejo: antes de subir fotos, redúcelas (por ejemplo con https://squoosh.app) a unos 1600 px
de ancho como mucho, para que la web cargue rápido.

### Añadir una tecnología
1. Descarga su icono en SVG (mira la sección de iconos) y guárdalo en `public/icons/`.
2. Añádela en `src/data/tecnologias.ts` con un id corto, por ejemplo `python: { nombre: 'Python', icono: 'python.svg' }`.
3. Para que salga en "Lo que sé", añade el id a una de las `categorias` del mismo archivo.
4. Ya la puedes usar en la lista `tecnologias` de cualquier proyecto.
5. Arriba del todo en `src/components/SobreMi.astro` hay dos listas:
   - `principales`: las 9 que se ven en el móvil, en filas de 3 (el resto está en "Ver todas las tecnologías").
     Mejor 3, 6 o 9 para que las filas queden completas.
   - `otras`: las que en ordenador no van en las columnas, sino en el desplegable "Otras tecnologías que uso".
     Si la dejas vacía (`[]`), el desplegable no aparece.

En "Lo que sé" solo se ven los iconos, a todo color. El nombre sale en una etiqueta al pasar el ratón
(o al tocar el icono en el móvil) y lo leen los lectores de pantalla.

### Cuántos proyectos por página
La página Proyectos enseña 4 cada vez; si hay más, salen las flechas "Anteriores / Siguientes".
Para cambiarlo, cambia `POR_PAGINA` en `src/pages/proyectos/index.astro` (sale dos veces: arriba y en el script).

Si escribes mal un id en un proyecto, `npm run dev` te avisa con un error que dice cuál es.

### Cambiar textos
- Saludo del inicio: `src/components/Hero.astro`
- Sobre mí: `src/components/SobreMi.astro`
- Email, LinkedIn, GitHub, CV: `src/data/site.ts`
- Contacto: `src/components/Contacto.astro`

### Cambiar colores
Todo el color está en `src/styles/global.css`, arriba del todo. Ahí tienes también, comentadas,
las paletas "Oliva y lima" e "Índigo y menta" por si quieres probarlas.

### Actualizar el CV
Sustituye `public/cv/Jorge-Eugenio-CV.pdf` por el nuevo **con el mismo nombre**.
Así la tarjeta "Currículum" de Contacto sigue funcionando sin tocar nada más.

### Página 404
`src/pages/404.astro`. GitHub Pages la muestra sola cuando alguien entra en una dirección que no existe.

## 5. Qué NO hacer

- **No subas `node_modules/` ni `dist/`.** Ya están en `.gitignore`; GitHub los genera solo.
- **No escribas enlaces internos a mano** como `href="/proyectos"`. Usa `url('proyectos/')`
  (de `src/utils/url.ts`), que añade el `/Portfolio/` del principio. Si no, los enlaces fallan en GitHub Pages.
- **No quites `base: '/Portfolio'`** de `astro.config.mjs` salvo que cambies el nombre del repo o uses un dominio propio.
- **No edites nada dentro de `dist/`.** Se borra y se vuelve a crear en cada `npm run build`.
- **No pongas espacios, tildes ni ñ** en los nombres de imágenes y archivos.
- **No metas el APK de DoorSentinel (82 MB) en `public/`.** Súbelo a una Release de GitHub,
  como ya haces, y enlázalo desde el `.md` del proyecto.
- **No borres `package-lock.json`.** GitHub lo usa para instalar exactamente las mismas versiones.

## 6. Iconos

Los iconos de tecnologías están **guardados dentro del proyecto**, en `public/icons/`, y se sirven
desde tu propia web. No dependen de ninguna página externa: si Devicon o cualquier otra web se cae,
los tuyos se siguen viendo.

Salen de dos colecciones gratuitas que puedes usar en tu web:
- [Devicon](https://devicon.dev): licencia MIT. Casi todos los iconos.
- [Simple Icons](https://simpleicons.org): licencia CC0. ESP32 (Espressif) y MkDocs.

Para añadir uno nuevo: búscalo en una de esas webs, descarga el `.svg` y guárdalo en `public/icons/`.
Si el logo es negro (como Expo o Astro), crea también una versión blanca y ponla en `iconoOscuro`
para que se vea en el modo oscuro.

MkDocs no tiene icono propio en esas colecciones; se usa el de Material for MkDocs.
El logo de React Native es el mismo átomo que el de React.

## 7. Animaciones y efectos

- **Menú de cristal**: al bajar, el menú se convierte en una cápsula de cristal. En Chrome y Edge
  además distorsiona lo que pasa por detrás; en Safari y Firefox se ve como cristal esmerilado.
  La distorsión se ajusta en `src/components/Header.astro` (el número `scale` del filtro).
  El cristal sobresale un poco por fuera del menú (el `.halo`), así que lo que pasa cerca del borde
  ya se distorsiona antes de entrar. Cuánto sobresale se cambia con los `22px` de `.halo`.
  Ojo: no pongas `view-transition-name`, `filter` ni `opacity` en la cabecera, porque rompen el cristal.
- **Cambio de tema**: el sol se transforma en luna y el modo nuevo aparece en un círculo que sale
  del botón (`src/components/ThemeToggle.astro` y el script de `Header.astro`).
- **Menú del móvil**: se despliega de arriba abajo y la hamburguesa se convierte en una X.

- **Olas**: la forma está en `src/utils/waves.ts` y la reacción al ratón en `src/components/Waves.astro`.
  En los dos archivos se explica arriba qué número cambia qué. También salen en la página 404.
- **Aparecer al bajar**: añade `data-reveal` a cualquier elemento (en la página Proyectos no se usa a propósito,
  para que se vea desde el principio que hay más proyectos debajo). Con `style="--i:2"` sale un poco más tarde,
  para que una lista entre en cascada.
- **Volver arriba**: `src/components/BackToTop.astro`.
- **Botones**: se levantan y brillan al pasar el ratón y se hunden un poco al pulsarlos. Los azules además
  tienen un destello que los cruza; se lo puedes poner a cualquier enlace añadiéndole la clase `shine`
  (lo llevan también las tarjetas de Contacto). El color del destello se cambia con `--shine-color`.
- **Iconos de "Lo que sé"**: al pulsar uno da un destello azul que se va solo, y sale su nombre en una etiqueta.
- **Filtro de Proyectos** (`src/components/FiltroTecnologias.astro`): las que salen siempre a la vista se eligen en
  `destacadasFiltro`, en `src/data/tecnologias.ts`. El resto va en "Más tecnologías" (ordenador) o en la hoja (móvil).
- **Galería** (`src/components/GaleriaProyecto.astro`): enseña unas pocas capturas y un "+N" con las demás. Si todas son
  `formato: movil` van en fila sin recortar. En el visor se pasa deslizando a los lados y se cierra deslizando arriba o abajo.
- **Todas las tecnologías (móvil)**: la hoja sube desde abajo; se cierra con la X, tocando fuera,
  con Esc o simplemente siguiendo hacia abajo por la página.
- Quien tenga activado "reducir movimiento" en su sistema ve la web sin animaciones.

## 8. Lo que escucho en Spotify (footer)

El footer puede enseñar la canción que suena en tu Spotify: carátula, canción, artistas, barritas y
barra de progreso. Si no suena nada, enseña "Lo último que escuché". Mientras `src/data/musica.ts`
tenga `worker: ''`, el widget no aparece.

Necesitas **Spotify Premium** (Spotify lo exige para usar su API) y una cuenta gratis de **Cloudflare**.
Se hace una sola vez y lleva unos 15 minutos.

### Paso 1 · Crear tu app en Spotify
1. Entra en https://developer.spotify.com/dashboard con tu cuenta y dale a **Create app**.
2. Rellena:
   - **App name:** `Portfolio TeurDev`
   - **App description:** `Muestra lo que escucho en mi portfolio`
   - **Website:** `https://teurdev.github.io/Portfolio/`
   - **Redirect URI:** `http://127.0.0.1:8888/callback` (exactamente así; Spotify no acepta `localhost`)
   - Marca **Web API** y acepta las condiciones.
3. En los ajustes de la app copia el **Client ID** y, con **View client secret**, el **Client Secret**.

### Paso 2 · Sacar la llave (refresh token)
En la carpeta del portfolio:
```bash
npm run spotify:token
```
Pega el Client ID y el Client Secret. Se abre el navegador: entras con Spotify y aceptas.
En la terminal aparece el **refresh token**. Es como una contraseña: no lo subas a GitHub ni lo pegues en ningún chat.

### Paso 3 · Crear el Worker en Cloudflare
1. Crea una cuenta en https://dash.cloudflare.com (gratis, sin tarjeta).
2. **Workers & Pages → Create → Worker** (plantilla "Hello World"). Llámalo `portfolio-spotify` y dale a **Deploy**.
3. **Edit code**: borra todo, pega el contenido de `spotify/worker.js` y dale a **Deploy**.
4. Crea el almacén para la llave: **Storage & Databases → Workers KV → Create**, con el nombre `portfolio-spotify`.
5. En tu Worker: **Settings → Bindings → Add → KV namespace**. Variable name: `SPOTIFY_KV`; elige el KV del paso anterior.
6. En tu Worker: **Settings → Variables and Secrets → Add**, de tipo **Secret**, estos tres:
   - `SPOTIFY_CLIENT_ID`
   - `SPOTIFY_CLIENT_SECRET`
   - `SPOTIFY_REFRESH_TOKEN` (el del paso 2)
7. Pon una canción y abre la dirección de tu Worker (algo como `https://portfolio-spotify.TU-USUARIO.workers.dev`).
   Tiene que salir un texto con `"status":"playing"` y los datos de la canción.

(Los nombres de los menús de Cloudflare pueden cambiar un poco; lo importante es el nombre exacto
de los secretos y del KV.)

### Paso 4 · Conectarlo con la web
Pega la dirección del Worker en `src/data/musica.ts`:
```ts
worker: 'https://portfolio-spotify.TU-USUARIO.workers.dev',
```
Sube los cambios y listo.

### Cada 6 meses
Spotify caduca la llave a los 6 meses. Cuando pase, el widget desaparece solo (no rompe nada) y en los
registros del Worker verás "La llave de Spotify ha caducado". Para arreglarlo:
1. `npm run spotify:token` otra vez.
2. En Cloudflare cambia el secreto `SPOTIFY_REFRESH_TOKEN` por el nuevo. No hace falta tocar nada más.

### Si no se puede conectar con Spotify
El widget no desaparece: enseña "Lo último que escuché". Usa la última canción que vio ese visitante y, si es su
primera visita, una "foto" de lo último que escuchaste tomada al publicar la web. La publica GitHub desde fuera de
España, así que los bloqueos del fútbol no le afectan (`src/utils/spotifyFoto.ts`). Si el Worker no responde en
8 segundos, se deja de esperar.

### El menú en el móvil
Arriba del todo se ve la barra entera ("Teur DEV", el sol y la hamburguesa). Al bajar, "Teur DEV" y el sol se
quedan arriba y solo te sigue la hamburguesa, como un botón redondo de cristal líquido a la derecha. Si la abres,
vuelve la barra entera (con el sol) y se despliega el menú. Está en `Header.astro`, al final de los estilos
("Al bajar: solo te sigue la hamburguesa").

### El disco del menú (easter egg)
En el ordenador, mientras estás escuchando algo, aparece un disco pequeño junto a "Sobre mí", del mismo color
(y se resalta con él). Al pulsarlo, o arrastrarlo hacia abajo, la página baja y el disco vuela a la caja del
footer: por el camino se convierte en el CD de verdad, y al llegar sale de la caja y se pone a girar. Si bajas
tú hasta el footer, cae solo; si vuelves a subir, regresa al menú. En el móvil no aparece.

En el menú el disco gira muy despacio. Hay dos versiones: **con el color de "Sobre mí"** (el mismo CD en tonos
del menú) y **original** (el CD con su arcoíris). Mientras decides, en el footer hay un botón de prueba
("Disco del menú: … · cambiar") que cambia entre las dos y recuerda la última. Cuando elijas:
1. En `NowPlaying.astro`, pon `DISCO_POR_DEFECTO` a `'tintado'` o `'original'`.
2. En `Footer.astro`, borra el botón (el bloque marcado con "PRUEBA").

En el footer, el CD solo sale de la caja cuando suena; en pausa o si no suena nada, se queda dentro asomando un poco.
Todo esto está en `NowPlaying.astro` (parte "El CD que viaja") y el hueco del menú en `Header.astro` (`data-cd-slot`).

### Cosas que conviene saber
- **Es público**: cualquiera que entre verá lo que escuchas en ese momento. Para quitarlo, deja `worker: ''`.
- **No quites el permiso** de la app en tu cuenta de Spotify (Ajustes → Apps), o el widget dejará de funcionar.
- Solo funciona desde tu web y desde `localhost:4321`. Si cambias de dominio, añade una variable `ALLOWED_ORIGINS`
  en el Worker con las direcciones permitidas separadas por comas.
- Normas de Spotify que ya cumple el widget y que no conviene tocar: el logo de Spotify al lado, que la canción
  y los artistas enlacen a Spotify y que la carátula no se recorte ni se tape.

## Portadas animadas de los proyectos
- Cada proyecto elige la suya con el campo `arte` de su `.md`. Los dibujos y el movimiento están en `src/components/PortadaProyecto.astro`.
- Un proyecto nuevo sin `arte` usa `portada` (una foto) o, si tampoco la tiene, su `logo` sobre `fondoLogo`.
- Se paran solas cuando no se ven en pantalla o si el sistema pide reducir el movimiento.

## Página "Hecho por mí" (oculta)
- Está en `src/pages/hecho-por-mi.astro`. No se enlaza desde ninguna página de la web y lleva `noindex`, así que Google no la enseña.
- Se llega desde el sello que pones en el pie de tus proyectos:
  `https://teurdev.github.io/Portfolio/hecho-por-mi/?de=Pepeland&tipo=web`
  - `de`: nombre del proyecto (sale en "Vienes de ..."). Si no lo pones, ese aviso no sale.
  - `tipo`: `web`, `app`, `proyecto`, `extension` o `juego`. Cambia la frase ("Esta app la he hecho yo...").
- En ordenador sale la tarjeta grande; en el móvil, las tarjetas en abanico y una barra fija abajo con el correo para copiar y "Escríbeme".
- El código del sello (pastilla clara, oscura o solo texto) está en `extras/sello-teur-dev.html`: ábrelo en el navegador y pulsa "Copiar código".

## Logo y favicon (Teur DEV_)
- El logo del menú es el texto de `site.marca` con un cursor azul que parpadea (`.cursor` en `Header.astro`).
- El favicon es la T con el cursor. Con JavaScript, el cursor parpadea y los colores siguen el tema de la web
  (script al final de `BaseLayout.astro`). Sin JavaScript se usa `public/favicon.svg`, que sigue el modo del sistema.
  `public/favicon.ico` y `public/apple-touch-icon.png` son para navegadores antiguos y para el icono del iPhone.
- Si el sistema tiene activado "reducir movimiento", el cursor no parpadea.

## Tema e imagen para compartir
- La web empieza en **modo claro**. Si un visitante cambia el tema, se recuerda su elección.
  Para que empiece en oscuro, cambia `'light'` por `'dark'` en `src/layouts/BaseLayout.astro` (dos sitios).
- La imagen que sale al compartir el enlace (LinkedIn, WhatsApp, X…) es `public/og.png` (1200×630).
  Si la cambias, mantén ese tamaño y ese nombre. LinkedIn guarda la imagen un tiempo: si no ves la nueva,
  pasa tu enlace por https://www.linkedin.com/post-inspector/ para que la vuelva a leer.

## 9. Estructura

```
public/                  Archivos que se copian tal cual a la web
  cv/                    Tu CV en PDF
  files/                 Descargas (RetroZMD.exe)
  icons/                 Iconos de tecnologías
  img/proyectos/         Logos y capturas de proyectos
src/
  components/            Trozos de página (menú, olas, contacto...)
  content/proyectos/     Un archivo .md por proyecto
  data/
    site.ts              Tu nombre, email, enlaces y CV
    tecnologias.ts       Tecnologías y categorías de "Lo que sé"
    musica.ts            Dirección del Worker de Spotify (widget del footer)
  layouts/BaseLayout.astro   Esqueleto común de todas las páginas
  pages/                 Cada archivo es una página de la web
    index.astro              Inicio
    proyectos/index.astro    Todos los proyectos con filtro
    proyectos/[slug].astro   Página de cada proyecto
  styles/global.css      Colores y estilos generales
  utils/                 Funciones de ayuda (enlaces y olas)
spotify/                 Script para sacar la llave y código del Worker (no forman parte de la web)
astro.config.mjs         Configuración (dirección de la web)
.github/workflows/deploy.yml   Publica la web al hacer push
```

## Comandos

| Comando           | Qué hace                                              |
| ----------------- | ----------------------------------------------------- |
| `npm install`     | Instala lo necesario (la primera vez)                 |
| `npm run dev`     | Abre la web en tu ordenador mientras trabajas         |
| `npm run build`   | Genera la web final en `dist/` (para comprobar errores) |
| `npm run preview` | Muestra la web final generada                         |
| `npm run spotify:token` | Saca la llave de Spotify para el widget del footer |
