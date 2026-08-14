#!/usr/bin/env bash
# Compila en LOCAL y sube el resultado al servidor. Sin Docker, sin Node
# en el servidor: viaja solo HTML ya generado.
#
#   ./despliegue/desplegar.sh usuario@illarek.org
set -euo pipefail

DESTINO="${1:?Uso: desplegar.sh usuario@servidor}"
RAIZ="/srv/illarek"
VERSION="$(date -u +%Y%m%d-%H%M%S)"

echo "→ Compilando"
npm ci
npm run build

echo "→ Subiendo versión $VERSION"
rsync -az --delete dist/ "$DESTINO:$RAIZ/versiones/$VERSION/"

echo "→ Activando"
# El symlink se reapunta de forma atómica (ln -T -f -s): no existe ningún
# instante en el que un visitante vea el sitio a medio copiar.
ssh "$DESTINO" bash -s <<REMOTO
set -euo pipefail
sudo chown -R caddy:caddy "$RAIZ/versiones/$VERSION"
sudo ln -Tfs "$RAIZ/versiones/$VERSION" "$RAIZ/actual"
# Conservar las 5 últimas versiones: volver atrás es reapuntar el symlink.
cd "$RAIZ/versiones" && ls -1t | tail -n +6 | xargs -r sudo rm -rf
REMOTO

echo
echo "Desplegado: $VERSION"
echo "Para revertir:  ssh $DESTINO 'ls $RAIZ/versiones' y reapuntar el symlink."
