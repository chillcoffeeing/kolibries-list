#!/usr/bin/env bash
# Lista de fundadores · despliegue en el VPS de Kolibries. Lo corre el usuario `sensei` (sin sudo)
# en ~sensei/proyectos/kolibries, que es un clon de este repo.
#
#   bash deploy/vps/deploy.sh               git pull + build + arrancar + comprobar
#   bash deploy/vps/deploy.sh --no-pull     igual, con el código que ya hay
#   bash deploy/vps/deploy.sh --rollback    vuelve a la imagen del despliegue anterior
#
# El build corre en el servidor (Docker rootless de sensei). Antes de construir, la imagen en
# marcha se etiqueta :anterior; si la comprobación falla, se vuelve a ella sola.
set -Eeuo pipefail

cd "$(dirname -- "${BASH_SOURCE[0]}")"
fail() { printf 'ERROR: %s\n' "$*" >&2; exit 1; }

PULL=1; ROLLBACK=0
for a in "$@"; do
  case "$a" in
    --no-pull) PULL=0 ;;
    --rollback) ROLLBACK=1 ;;
    *) sed -n '5,7p' "$0" | sed 's/^# *//' >&2; exit 2 ;;
  esac
done

[[ "$(id -u)" != 0 ]] || fail "No como root: entra como sensei."
# Un despliegue a la vez (CI y manual): el segundo espera a que termine el primero.
exec 9>"${XDG_RUNTIME_DIR:-/tmp}/sensei-kolibries-deploy.lock"
flock -n 9 || { echo "==> Hay otro despliegue en curso; espero a que termine"; flock 9; }
[[ -f .env ]] || fail "Falta deploy/vps/.env (copia .env.example)."
export DOCKER_HOST=${DOCKER_HOST:-unix:///run/user/$(id -u)/docker.sock}
PUERTO=$(sed -n 's/^PUERTO=//p' .env | tr -d '"\r')
[[ "$PUERTO" =~ ^[0-9]+$ ]] || fail "PUERTO inválido en deploy/vps/.env."
IMG=sensei-kolibries-app
HOST_HDR='Host: kolibries.bysensei.com'

# / debe dar 200 y la imagen del correo también (el correo de bienvenida la carga desde aquí).
check() {
  local i home img
  for i in $(seq 1 20); do
    home=$(curl -s -o /dev/null -w '%{http_code}' -m 3 -H "$HOST_HDR" "http://127.0.0.1:$PUERTO/" || true)
    img=$(curl -s -o /dev/null -w '%{http_code}' -m 3 -H "$HOST_HDR" "http://127.0.0.1:$PUERTO/email/patron.png" || true)
    [[ "$home" == 200 && "$img" == 200 ]] && break
    sleep 2
  done
  if [[ "$home" != 200 || "$img" != 200 ]]; then
    echo "    / respondió HTTP ${home:-000} y /email/patron.png HTTP ${img:-000} (se esperaba 200 y 200)"
    return 1
  fi
  echo "    / y /email/patron.png dan 200: en marcha en 127.0.0.1:$PUERTO"
}

restore_previous() {
  docker image inspect "$IMG:anterior" >/dev/null 2>&1 || fail "No hay $IMG:anterior para volver."
  docker image tag "$IMG:anterior" "$IMG:latest"
  docker compose up -d --no-build --remove-orphans
}

if [[ "$ROLLBACK" == 1 ]]; then
  echo "==> Volviendo al despliegue anterior"
  restore_previous
  check || fail "El despliegue anterior tampoco responde."
  exit 0
fi

if [[ "$PULL" == 1 ]]; then
  echo "==> git pull"
  git -C ../.. pull --ff-only
fi
echo "==> Commit $(git -C ../.. log -1 --format='%h %s')"

docker image inspect "$IMG:latest" >/dev/null 2>&1 && docker image tag "$IMG:latest" "$IMG:anterior"

echo "==> Build (svelte-check y vite build dentro de Docker)"
docker compose build --pull
echo "==> Arrancando"
docker compose up -d --remove-orphans
echo "==> Comprobando"
if ! check; then
  echo "==> Falló la comprobación: vuelvo al despliegue anterior" >&2
  restore_previous && check || true
  fail "Despliegue nuevo descartado. Logs: docker compose -f deploy/vps/compose.yaml logs --tail 50"
fi
docker image prune -f >/dev/null
echo "==> Listo"
