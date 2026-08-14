#!/usr/bin/env bash
# Prepara un Ubuntu limpio para servir illarek.org SIN Docker.
#
#   sudo bash instalar.sh <usuario-que-despliega>
#
# Ejecutar una sola vez. El usuario indicado será el dueño de /srv/illarek-web,
# para que los despliegues posteriores NO necesiten sudo.
set -euo pipefail

USUARIO="${1:?Uso: sudo bash instalar.sh <usuario-que-despliega>}"
id "$USUARIO" >/dev/null 2>&1 || { echo "El usuario '$USUARIO' no existe." >&2; exit 1; }

echo "→ Instalando Caddy desde el repositorio oficial"
apt-get update -qq
apt-get install -y -qq debian-keyring debian-archive-keyring apt-transport-https curl rsync

curl -fsSL https://dl.cloudsmith.io/public/caddy/stable/gpg.key \
  | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -fsSL https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt \
  > /etc/apt/sources.list.d/caddy-stable.list

apt-get update -qq
apt-get install -y -qq caddy

echo "→ Creando /srv/illarek-web"
# versiones/  guarda cada despliegue con su fecha
# actual      es un enlace simbólico a la versión que se está sirviendo
#
# El dueño es el usuario que despliega y el grupo es caddy: así rsync sube
# sin sudo y Caddy puede leer. Sin sudo en el despliegue no hay que pelear
# con contraseñas por SSH ni abrir permisos de más.
mkdir -p /srv/illarek-web/versiones
chown -R "$USUARIO":caddy /srv/illarek-web
chmod -R 755 /srv/illarek-web

mkdir -p /var/log/caddy
chown caddy:caddy /var/log/caddy

echo "→ Abriendo los puertos 80 y 443"
if command -v ufw >/dev/null 2>&1; then
  ufw allow 80/tcp  >/dev/null 2>&1 || true
  ufw allow 443/tcp >/dev/null 2>&1 || true
  ufw status | head -1
else
  echo "  ufw no está instalado; revisa el cortafuegos de tu proveedor."
fi

echo "→ Instalando el Caddyfile"
cp "$(dirname "$0")/Caddyfile" /etc/caddy/Caddyfile
caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile

systemctl enable --now caddy
systemctl reload caddy

echo
echo "Listo. Caddy está corriendo pero /srv/illarek-web/actual aún no existe:"
echo "el sitio dará error hasta que subas la primera versión con:"
echo
echo "    ./despliegue/desplegar.sh $USUARIO@<servidor>"
