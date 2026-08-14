# Cómo contribuir

Gracias por el interés. Este repositorio es el sitio web de Illarek: la
landing y las notas de trabajo. El código de los proyectos (gestión escolar,
red en malla, herramientas de investigación) vive en repositorios aparte.

> *English speakers: contributions in English are welcome. Open the issue or
> pull request in whichever language you are comfortable with — we read both.*

## Antes de escribir código

**Abre un issue primero** si el cambio es de fondo: rediseños, dependencias
nuevas, cambios de estructura. Nos ahorra a los dos el trabajo de revisar un
pull request que iba en otra dirección. Para erratas, enlaces rotos o arreglos
pequeños, ve directo al pull request.

## Poner el proyecto en marcha

```bash
git clone https://github.com/illarek-lab/illarek-web.git
cd illarek-web
npm install
npm run dev      # http://localhost:4321
```

Hace falta Node 22 (está en `.nvmrc`, así que `nvm use` lo resuelve).

Antes de abrir el pull request:

```bash
npm run build    # tiene que pasar; el CI lo repite
```

**La detección automática de idioma no funciona en `npm run dev`.** Vive en
Caddy, no en el sitio, así que en desarrollo se navega con el botón ES/EN.

## Qué toca dónde

- **Un texto de la landing** → `src/i18n/ui.ts`, nunca dentro de un componente.
  Hay que cambiar la clave en los dos idiomas.
- **Una nota del blog** → un `.md` en `src/content/blog/es/` o `en/`.
  Ver el formato del frontmatter en el README.
- **Colores, tipografías, espaciados** → los tokens de `src/styles/global.css`.
  Si necesitas un color que no está, discútelo en un issue antes: la paleta
  es corta a propósito.
- **Configuración del servidor** → `despliegue/Caddyfile` (nativo) y
  `Caddyfile` + `docker-compose.yml` (Docker). Si tocas uno, toca el otro:
  deben comportarse igual.

## Traducciones

Cada nota tiene un campo `translationKey`. Las versiones en español e inglés
llevan **el mismo valor**, y eso es lo que hace que el botón de idioma salte a
la traducción en vez de a un 404. Si traduces una nota existente, copia su
`translationKey` tal cual.

No traducimos con máquina y publicamos sin revisar. Si no dominas el idioma de
destino, abre el issue igual y lo marcamos como pendiente de traducción.

## Criterios de revisión

Miramos, por este orden:

1. **¿Funciona sin JavaScript?** El sitio entero tiene que ser navegable con
   los scripts desactivados. Si tu cambio lo rompe, no entra.
2. **¿Funciona en un teléfono viejo y con conexión mala?** Cada kilobyte nuevo
   tiene que justificarse. No añadimos dependencias de frontend sin discutirlo.
3. **¿Es accesible?** Contraste suficiente, foco de teclado visible, texto
   alternativo en las imágenes, y respeto por `prefers-reduced-motion`.
4. **¿No llama a terceros?** Las tipografías van autoalojadas y no hay
   analítica que rastree. Nada de peticiones a dominios externos.

## Commits

En español o inglés, en imperativo y explicando el porqué cuando no sea obvio:

```
Corrige el salto del conmutador de idioma en las notas sin traducción
```

No hace falta seguir Conventional Commits.

## Conducta

Al participar aceptas el [Código de conducta](CODE_OF_CONDUCT.md).

## Vulnerabilidades

**No abras un issue público.** Sigue lo que dice [SECURITY.md](SECURITY.md).
