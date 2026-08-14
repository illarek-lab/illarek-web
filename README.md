# illarek.org

Sitio de Illarek: landing bilingüe (ES/EN) y blog en Markdown. Astro genera
HTML estático y Caddy lo sirve. No hay base de datos ni proceso de servidor:
el contenido vive en Git y cada push lo publica.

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

## Cómo se despliega

El sitio es HTML estático servido por **Caddy**. No hay Docker, ni Nginx, ni
Node en el servidor: GitHub Actions compila y sube el resultado por rsync.

## Dónde vive el sitio

| | URL | Para qué |
|---|---|---|
| **Producción** | `illarek.org` | El sitio real, servido por Caddy |
| **Vista previa** | `illarek-lab.github.io/illarek-web/` | Copia de `main`, con `noindex` |

Como el repositorio no se llama `illarek-lab.github.io`, en Pages el sitio
cuelga del subdirectorio `/illarek-web/`. Astro reescribe los assets solos,
pero **no** los enlaces escritos a mano: todo `href` interno tiene que pasar
por `localizePath()` o `withBase()` (`src/i18n/ui.ts`). El CI compila ambas
variantes y falla si queda una ruta sin prefijo, porque en illarek.org
funcionaría y en Pages daría 404.

```bash
npm run build        # illarek.org (raíz)
npm run build:pages  # GitHub Pages (subdirectorio + noindex)
```

Si se renombra el repositorio, hay que cambiar `BASE_PATH` en `package.json`
y en `.github/workflows/pages.yml`.

## Estructura en el servidor

```
/srv/                          servicios que este servidor sirve al exterior
├── illarek/                   el sitio web
│   ├── repo/                  clon SOLO para la configuración (Caddyfile)
│   ├── versiones/             cada despliegue, fechado
│   └── actual -> versiones/…  lo que Caddy sirve ahora
├── escuela/                   (futuro) sistema escolar
│   ├── repo/                  el clon de git
│   ├── datos/                 lo que genera el programa      chmod 700
│   └── .env                   secretos, fuera del repo       chmod 600
└── malla/                     (futuro) backend de la app P2P

/home/<usuario>/lab/           clones para leer y experimentar
```

Dos reglas sostienen esto:

**En `/srv/` no se edita código a mano.** Lo que hay ahí llega por despliegue
o por `git pull`. Un servidor con parches hechos a mano deja de ser
reproducible, y eso se descubre el día que toca reinstalarlo.

**Los datos van separados del código.** La copia de seguridad es entonces
`datos/` y `.env`; el código siempre se puede volver a clonar.

El sitio web es el único caso donde no se clona nada para servir: GitHub
Actions entrega el HTML ya compilado. El clon de `repo/` existe solo para
tener el `Caddyfile` versionado en el servidor.

```bash
sudo bash despliegue/estructura-servidor.sh <usuario>
```

## Puesta en marcha del servidor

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
`/srv/illarek-web/versiones/<fecha>` y se activa reapuntando el symlink `actual`
de forma atómica: nadie ve el sitio a medio copiar. Se conservan las cinco
últimas versiones, así que volver atrás es reapuntar el symlink a la anterior.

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
