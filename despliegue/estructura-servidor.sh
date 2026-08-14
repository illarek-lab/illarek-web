#!/usr/bin/env bash
# ─────────────────────────────────────────────────────────────────────
#  Crea la estructura de directorios de proyectos en el servidor.
#
#      sudo bash estructura-servidor.sh <usuario>
#
#  Convención (sigue el estándar FHS de Linux):
#
#    /srv/         datos y servicios que este servidor SIRVE al exterior
#    /home/<usr>/  trabajo personal: clones para leer, probar, romper
#
#  La regla que sostiene todo: en /srv/ NUNCA se edita código a mano.
#  Lo que hay ahí llega por despliegue o por `git pull`, siempre desde el
#  repositorio. Un servidor con cambios hechos a mano deja de ser
#  reproducible, y eso solo se descubre el día que hay que reinstalarlo.
# ─────────────────────────────────────────────────────────────────────
set -euo pipefail

USUARIO="${1:?Uso: sudo bash estructura-servidor.sh <usuario>}"
id "$USUARIO" >/dev/null 2>&1 || { echo "El usuario '$USUARIO' no existe." >&2; exit 1; }

echo "→ Creando /srv"

# ── El sitio web ─────────────────────────────────────────────────────
# repo/       clon del repositorio SOLO para la configuración del servidor
#             (Caddyfile, scripts). Nunca se compila aquí.
# versiones/  cada despliegue, fechado. Las sube GitHub Actions.
# actual      symlink a la versión que Caddy está sirviendo.
mkdir -p /srv/illarek-web/versiones
chown -R "$USUARIO":caddy /srv/illarek-web
chmod -R 755 /srv/illarek-web

# ── Proyectos que sí ejecutan código ─────────────────────────────────
# Se crean vacíos ahora para fijar la convención desde el principio:
#   repo/   el clon de git. Se actualiza con pull, no se edita.
#   datos/  lo que el programa genera: subidas, base de datos, adjuntos.
#   .env    secretos. Fuera del repositorio y con permisos 600.
#
# Separar datos de código hace que la copia de seguridad sea trivial:
# se respalda datos/ y .env; el código siempre se puede volver a clonar.
for proyecto in escuela malla; do
  mkdir -p "/srv/$proyecto/datos"
  chown -R "$USUARIO":"$USUARIO" "/srv/$proyecto"
  chmod 750 "/srv/$proyecto"
  chmod 700 "/srv/$proyecto/datos"
done

# ── Trabajo personal ─────────────────────────────────────────────────
# Aquí sí se clona, se experimenta y se rompe. Nada de esto se sirve.
sudo -u "$USUARIO" mkdir -p "/home/$USUARIO/lab"

echo
echo "Estructura creada:"
echo
echo "  /srv/illarek-web/          el sitio web"
echo "    ├── repo/            (pendiente) configuración del servidor"
echo "    ├── versiones/       cada despliegue, fechado"
echo "    └── actual           symlink a la versión servida"
echo
echo "  /srv/escuela/          sistema escolar     (vacío, para después)"
echo "  /srv/malla/            backend de la app   (vacío, para después)"
echo "    ├── repo/            el clon de git"
echo "    ├── datos/           lo que genera el programa  (chmod 700)"
echo "    └── .env             secretos                   (chmod 600)"
echo
echo "  /home/$USUARIO/lab/    clones para leer y experimentar"
echo
echo "Siguiente paso: clonar la configuración del sitio."
echo
echo "  git clone --depth 1 https://github.com/illarek-lab/illarek-web.git \\"
echo "      /srv/illarek-web/repo"
echo "  sudo cp /srv/illarek-web/repo/despliegue/Caddyfile /etc/caddy/Caddyfile"
