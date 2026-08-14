# illarek.org

Sitio de Illarek: landing bilingüe (ES/EN) y blog en Markdown. Astro genera
HTML estático, Nginx lo sirve dentro de un contenedor y Caddy termina TLS
delante. No hay base de datos ni proceso de servidor: el contenido vive en Git.

## Desarrollo

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
npm run preview  # sirve dist/ localmente
```

## Estructura

```
src/
├── config.ts              Correo, GitHub, dominio. Tocar solo aquí.
├── i18n/ui.ts             TODOS los textos de la landing, en ES y EN.
├── content/blog/es|en/    Las notas, en Markdown.
├── content.config.ts      Esquema del frontmatter (lo valida en build).
├── components/
│   ├── Khipu.astro        Elemento firma: cordeles = proyectos, nudos = componentes.
│   ├── Landing.astro      La página de inicio completa, compartida por ES y EN.
│   ├── ListaNotas.astro   Índice del blog.
│   └── Nota.astro         Una nota, con los estilos de la prosa.
├── layouts/Base.astro     <head>, hreflang, canónicas, cabecera y pie.
└── pages/                 Rutas. Las de /en/ son envoltorios de 3 líneas.
```

**Para cambiar un texto de la landing no se toca ningún componente**: todo
está en `src/i18n/ui.ts`, con la misma clave en los dos idiomas. Si falta una
clave en inglés, cae al español en vez de romper el build.

## Publicar una nota

Crear un `.md` en `src/content/blog/es/` (y su par en `en/` si hay traducción):

```markdown
---
title: "Título de la nota"
description: "Una o dos frases: se usan en el listado y en las metaetiquetas."
pubDate: 2026-08-20
lang: es
translationKey: "clave-compartida"   # mismo valor en la versión EN
tags: ["p2p", "campo"]
draft: false
---

El cuerpo, en Markdown.
```

`translationKey` es lo que hace que el botón ES/EN salte a la traducción y no
a un 404. Si una nota no tiene par, el botón lleva al índice del blog.
Con `draft: true` la nota no se compila.

## Dónde vive el sitio

| | URL | Para qué |
|---|---|---|
| **Producción** | `illarek.org` | El sitio real, servido por Caddy desde el servidor propio |
| **Vista previa** | `illarek-lab.github.io/illarek-web/` | Copia automática de `main`, con `noindex` |

La vista previa se publica sola en cada push a `main`. Va marcada con
`noindex` y con la canónica apuntando a illarek.org para que no compita con el
dominio real en los buscadores.

Como el repositorio no se llama `illarek-lab.github.io`, en Pages el sitio
cuelga del subdirectorio `/illarek-web/`. Astro reescribe los assets solos,
pero **no** los enlaces escritos a mano, así que todo `href` interno tiene que
pasar por `localizePath()` o `withBase()` (`src/i18n/ui.ts`). El CI comprueba
ambas compilaciones: si alguien escribe una ruta absoluta a mano, en
illarek.org funcionaría y en Pages daría 404, y eso salta antes de publicarse.

```bash
npm run build        # para illarek.org (raíz)
npm run build:pages  # para GitHub Pages (subdirectorio + noindex)
```

Si algún día se renombra el repositorio, hay que cambiar `BASE_PATH` en
`package.json` y en `.github/workflows/pages.yml`.

Para activarlo: **Settings → Pages → Source: GitHub Actions** (no
"Deploy from a branch"). El repositorio debe ser público: con el plan
gratuito, Pages no funciona en repositorios privados.

## Dos formas de desplegar

El sitio es HTML estático: **no necesita Docker**. Hay dos montajes en el
repositorio y la lógica de idioma es idéntica en los dos, porque vive en Caddy.

| | Sin Docker (`despliegue/`) | Con Docker (`docker-compose.yml`) |
|---|---|---|
| Piezas | Caddy y una carpeta | Caddy + contenedor Nginx |
| RAM en reposo | ~30 MB | ~90 MB |
| Node en el servidor | no | no (con CI) |
| Volver a la versión anterior | reapuntar un symlink | cambiar el tag de la imagen |
| Ver los logs | `journalctl -u caddy` | `docker compose logs` |
| Convive con otros servicios | hay que coordinar puertos | aislado |

**Recomendación: sin Docker**, salvo que el servidor vaya a alojar más cosas
o que se quiera el mismo entorno exacto en local y en producción. Para un
sitio estático solo, el contenedor de Nginx no aporta nada que Caddy no haga.

## Despliegue sin Docker

En el servidor, una sola vez:

```bash
scp -r despliegue usuario@servidor:/tmp/
ssh usuario@servidor 'sudo bash /tmp/despliegue/instalar.sh'
```

Después, cada publicación desde tu máquina:

```bash
./despliegue/desplegar.sh usuario@illarek.org
```

Compila en local y sube solo el HTML por rsync. Cada despliegue queda en
`/srv/illarek/versiones/<fecha>` y se activa reapuntando el symlink `actual`
de forma atómica: nadie ve el sitio a medio copiar. Se conservan las cinco
últimas versiones, así que volver atrás es reapuntar el symlink a la anterior.

## Despliegue con Docker

Requisitos: Docker Engine con el plugin `compose`, y los dominios
`illarek.org`, `www.illarek.org`, `kankunapaq.com` y `www.kankunapaq.com`
apuntando por A/AAAA a la IP del servidor.

```bash
sudo mkdir -p /srv/illarek && cd /srv/illarek
git clone <repo> .
docker compose up -d --build
```

Caddy pide los certificados a Let's Encrypt solo la primera vez y los renueva
sin intervención. Viven en el volumen `caddy_data`: **no borrar ese volumen**,
o cada recreación pedirá certificados nuevos y se topará con el límite de
emisiones de Let's Encrypt.

Actualizar:

```bash
git pull && docker compose up -d --build
```

### Despliegue desde CI (recomendado)

Compilar en el servidor gasta RAM que el servidor puede no tener.
`.github/workflows/deploy.yml` construye la imagen en GitHub Actions, la
publica en GHCR y el servidor solo la descarga. Para activarlo:

1. En `docker-compose.yml`, comentar `build: .` y descomentar la línea `image:`.
2. Definir estos secretos en el repositorio:
   `SSH_HOST`, `SSH_USER`, `SSH_KEY` y `GHCR_TOKEN`
   (un token con permiso `read:packages`).

## Idioma automático

El sitio decide el idioma en Caddy, antes de servir nada. Sin JavaScript y sin
parpadeo. El orden de prioridad es:

1. **El botón ES/EN.** Sus enlaces llevan `?lang=es` o `?lang=en`. Caddy guarda
   la elección en la cookie `illarek_lang` (un año) y limpia la URL.
2. **La cookie.** Una vez elegido, manda siempre sobre el navegador.
3. **La cabecera `Accept-Language`.** Solo se va a inglés a quien no declara
   español en ninguna posición. El español es el idioma por defecto.

Se usa el idioma del navegador y no la IP a propósito: un peruano en el
extranjero quiere español y un cooperante inglés en Lima quiere inglés. La IP
acierta menos y obligaría a recompilar Caddy con el plugin de GeoIP.

**Solo se redirige la raíz `/`.** Un enlace directo a `/blog/lo-que-sea/` nunca
rebota: quien lo comparte espera que el receptor vea esa página. La raíz
responde con `Vary: Accept-Language, Cookie` para que ningún proxy sirva la
versión cacheada del idioma equivocado.

La redirección es 302 (temporal), no 301: la versión correcta depende de quién
pregunte, y los buscadores siguen indexando ambos idiomas gracias a las
etiquetas `hreflang`. En desarrollo (`npm run dev`) no hay detección, porque
vive en Caddy y no en el sitio.

## Migración desde kankunapaq.com

El `Caddyfile` ya redirige el dominio anterior con un **301 permanente**, que
es lo que traslada el posicionamiento acumulado al dominio nuevo. Para que
funcione:

- Apuntar el DNS de `kankunapaq.com` a este servidor. Si sigue detrás de
  Cloudflare, o se pasa el DNS aquí, o se configura la redirección como
  regla en Cloudflare (entonces el bloque del `Caddyfile` sobra).
- Mantener `kankunapaq.com` registrado y renovado al menos dos años más:
  un 301 solo transmite autoridad mientras el dominio siga respondiendo.
- Declarar el cambio de dirección en Google Search Console, con ambas
  propiedades verificadas.
- No borrar el bloque de redirección aunque el tráfico caiga: los enlaces
  externos antiguos seguirán llegando durante años.

## Pendientes antes de publicar

- [ ] `src/config.ts`: correo real y URL real de la organización en GitHub.
- [ ] `Caddyfile`: el `email` del bloque global (avisos de Let's Encrypt).
- [ ] Verificar el stack declarado de cada proyecto en `Landing.astro`.
- [ ] Sustituir las dos notas de ejemplo por contenido propio.
- [ ] Imagen de Open Graph (1200×630) en `public/` y su `<meta>` en `Base.astro`.

## Contribuir

Lee [CONTRIBUTING.md](CONTRIBUTING.md) antes de abrir un pull request. En
corto: abre un issue primero si el cambio es de fondo, `npm run build` tiene
que pasar, y los textos van en los dos idiomas.

Al participar aceptas el [Código de conducta](CODE_OF_CONDUCT.md).

¿Encontraste una vulnerabilidad? **No abras un issue público**: lee
[SECURITY.md](SECURITY.md).

## Licencias

Código bajo MIT, contenido bajo CC BY-SA 4.0. El detalle y el porqué de esa
separación están en [LICENCIAS.md](LICENCIAS.md).
