#!/usr/bin/env bash
# Prepara un Ubuntu limpio para servir illarek.org SIN Docker.
# Ejecutar una sola vez, como root:  sudo bash instalar.sh
set -euo pipefail

echo "→ Instalando Caddy desde el repositorio oficial"
apt-get update -qq
apt-get install -y -qq debian-keyring debian-archive-keyring apt-transport-https curl

curl -fsSL https://dl.cloudsmith.io/public/caddy/stable/gpg.key \
  | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
curl -fsSL https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt \
  > /etc/apt/sources.list.d/caddy-stable.list

apt-get update -qq
apt-get install -y -qq caddy

echo "→ Creando la estructura en /srv/illarek"
# versiones/  guarda cada despliegue con su fecha
# actual      es un enlace simbólico a la versión que se está sirviendo
mkdir -p /srv/illarek/versiones
chown -R caddy:caddy /srv/illarek
mkdir -p /var/log/caddy
chown caddy:caddy /var/log/caddy

echo "→ Instalando el Caddyfile"
cp "$(dirname "$0")/Caddyfile" /etc/caddy/Caddyfile
caddy validate --config /etc/caddy/Caddyfile --adapter caddyfile

systemctl enable --now caddy
systemctl reload caddy

echo
echo "Listo. Falta subir el sitio con desplegar.sh desde tu máquina."
echo "Comprueba que illarek.org y kankunapaq.com apuntan por DNS a este servidor"
echo "ANTES de que Caddy pida los certificados."
