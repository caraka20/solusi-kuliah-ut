#!/usr/bin/env bash
# Dijalankan berkala oleh jasatugas-update.timer di VPS.
# Memasang commit terbaru di main setelah pemeriksaan GitHub ("Validate project") lolos.
# Build dikerjakan di folder terpisah; bila pengecekan gagal, versi lama dikembalikan.
set -euo pipefail

REPO="caraka20/solusi-kuliah-ut"
APP="/var/www/jasatugas.mhsut.com"
BUILD="/var/www/jasatugas-build"
DATA="/root/jasatugas-data"
DB="/var/lib/solusi-kuliah-ut/testimonials.sqlite"
API="http://127.0.0.1:3004"
BATCH_SECONDS=240 # Beri jeda supaya beberapa artikel admin terpasang sekaligus.

exec 9>"$DATA/update.lock"
flock -n 9 || exit 0

cd "$APP"
CURRENT="$(git rev-parse HEAD)"
TARGET="$(git ls-remote origin refs/heads/main | cut -f1)"
[ -n "$TARGET" ] || { echo "GitHub tidak bisa dihubungi."; exit 1; }
[ "$TARGET" != "$CURRENT" ] || exit 0
# Berhenti setelah 3 kali gagal untuk commit yang sama.
[ "$(grep -cx "$TARGET" "$DATA/gagal" 2>/dev/null || true)" != 3 ] || exit 0

RESULT="$(curl -fsS -m 20 "https://api.github.com/repos/$REPO/commits/$TARGET/check-runs?check_name=Validate%20project" |
  node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const r=JSON.parse(s).check_runs[0];console.log(r?(r.conclusion||"menunggu"):"menunggu")})')"
case "$RESULT" in
  success) ;;
  menunggu | cancelled) echo "Menunggu pemeriksaan GitHub: ${TARGET:0:7}"; exit 0 ;;
  *) echo "Pemeriksaan GitHub gagal ($RESULT): ${TARGET:0:7}"; printf '%s\n' "$TARGET" "$TARGET" "$TARGET" >"$DATA/gagal"; exit 1 ;;
esac

git fetch -q origin main
[ "$(git rev-parse origin/main)" = "$TARGET" ] || exit 0
[ $(($(date +%s) - $(git log -1 --format=%ct "$TARGET"))) -ge "$BATCH_SECONDS" ] || exit 0

SWAPPED=""
DEPS_SWAPPED=""

count_chats() {
  curl -fsS -m 10 "$API/api/testimonials/chat" |
    node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>console.log(JSON.parse(s).items.length))'
}

reload_app() {
  set -a
  . "$APP/.env.production"
  set +a
  export TESTIMONIAL_DB_PATH="$DB"
  (cd "$APP" && pm2 startOrReload ecosystem.config.cjs --env production --update-env >/dev/null)
}

wait_ready() {
  for _ in $(seq 15); do
    sleep 2
    curl -fsS -m 5 "$API/api/health" >/dev/null 2>&1 && return 0
  done
  return 1
}

DONE=""

# Dijalankan setiap kali skrip berhenti; tidak melakukan apa pun bila sudah beres.
finish() {
  [ -z "$DONE" ] || return 0
  set +e
  echo "Commit ${TARGET:0:7} gagal dipasang."
  echo "$TARGET" >>"$DATA/gagal"
  cd "$APP"
  git reset -q --hard "$CURRENT"
  if [ -n "$DEPS_SWAPPED" ]; then
    rm -rf node_modules
    mv node_modules.prev node_modules
  fi
  if [ -n "$SWAPPED" ]; then
    rm -rf .next
    mv .next.prev .next
    reload_app
    if wait_ready; then
      echo "Versi lama sudah jalan lagi."
    else
      echo "PERIKSA: versi lama belum merespons."
    fi
  fi
  exit 1
}
trap finish EXIT

echo "Memasang ${TARGET:0:7} (sekarang ${CURRENT:0:7})"

# 1. Build di folder terpisah.
rm -rf "$BUILD"
git clone -q --depth 1 -b main "https://github.com/$REPO.git" "$BUILD"
chmod 700 "$BUILD"
cd "$BUILD"
[ "$(git rev-parse HEAD)" = "$TARGET" ] || { echo "Ada commit lebih baru, dicoba lagi nanti."; DONE=1; exit 0; }
install -m 600 "$APP/.env.production" .env.production
nice -n 10 npm ci --no-audit --no-fund >"$DATA/build.log" 2>&1
nice -n 10 npm run build >>"$DATA/build.log" 2>&1
test -f .next/standalone/server.js
rm -rf .next/standalone/public .next/standalone/.next/static
cp -R public .next/standalone/public
cp -R .next/static .next/standalone/.next/static

# 2. Cadangkan database dan simpan 10 cadangan otomatis terakhir.
BEFORE="$(count_chats)"
BACKUP="$DATA/backup/auto-$(date +%Y%m%d-%H%M%S).sqlite"
node -e '
  const Database = require("better-sqlite3");
  const [from, to] = process.argv.slice(1);
  new Database(from, { readonly: true }).backup(to).then(() => {
    const copy = new Database(to);
    copy.pragma("journal_mode = DELETE");
    const ok = copy.pragma("integrity_check", { simple: true });
    copy.close();
    if (ok !== "ok") throw new Error(ok);
  }).catch((error) => { console.error(error); process.exit(1); });
' "$DB" "$BACKUP"
find "$DATA/backup" -maxdepth 1 -name 'auto-*.sqlite' | sort -r | tail -n +11 | xargs -r rm -f

# 3. Tukar versi.
cd "$APP"
rm -rf .next.prev node_modules.prev
git reset -q --hard "$TARGET"
mv .next .next.prev
SWAPPED=1
mv "$BUILD/.next" .next
mv node_modules node_modules.prev
DEPS_SWAPPED=1
mv "$BUILD/node_modules" node_modules
reload_app

# 4. Pastikan sehat dan testimoni tidak berkurang.
wait_ready
curl -fsS -m 15 -o /dev/null "$API/"
AFTER="$(count_chats)"
[ "$AFTER" -ge "$BEFORE" ]

DONE=1
rm -f "$DATA/gagal"
rm -rf "$BUILD"
pm2 save >/dev/null
echo "Berhasil: ${TARGET:0:7}, chat $BEFORE -> $AFTER"
