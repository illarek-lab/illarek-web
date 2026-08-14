#!/usr/bin/env bash
# Compila en LOCAL y sube el resultado al servidor. Sin Docker y sin Node
# en el servidor: viaja solo HTML ya generado.
#
#   ./despliegue/desplegar.sh usuario@illarek.org
#
# No usa sudo: /srv/illarek-web pertenece al usuario que despliega (lo deja así
# instalar.sh). Un despliegue que pide contraseña por SSH se queda colgado
# sin decir por qué.
set -euo pipefail

DESTINO="${1:?Uso: desplegar.sh usuario@servidor}"
RAIZ="/srv/illarek-web"
VERSION="$(date -u +%Y%m%d-%H%M%S)"

echo "→ Comprobando el acceso"
ssh -o BatchMode=yes "$DESTINO" "test -w '$RAIZ/versiones'" || {
  echo "No puedo escribir en $RAIZ/versiones como $DESTINO." >&2
  echo "¿Ejecutaste instalar.sh pasándole este mismo usuario?" >&2
  exit 1
}

echo "→ Compilando"
npm ci
npm run build

echo "→ Subiendo la versión $VERSION"
rsync -az --delete dist/ "$DESTINO:$RAIZ/versiones/$VERSION/"

echo "→ Activando"
# El symlink se reapunta de forma atómica (ln -Tfs): no existe ningún
# instante en el que un visitante vea el sitio a medio copiar.
ssh "$DESTINO" bash -s <<REMOTO
set -euo pipefail
ln -Tfs "$RAIZ/versiones/$VERSION" "$RAIZ/actual"
# Conservar las 5 últimas versiones: volver atrás es reapuntar el symlink.
cd "$RAIZ/versiones" && ls -1t | tail -n +6 | xargs -r rm -rf
REMOTO

echo
echo "Desplegado: $VERSION"
echo "Comprueba:  curl -I https://illarek.org"
echo "Revertir:   ssh $DESTINO 'ln -Tfs $RAIZ/versiones/<otra> $RAIZ/actual'"
