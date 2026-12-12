#!/usr/bin/env bash
# Upload folder htdocs/ ke InfinityFree lewat FTP.
# Kredensial dibaca dari .env.ftp (di-gitignore), isinya:
#   FTP_HOST=ftpupload.net
#   FTP_USER=if0_12345678
#   FTP_PASS=...            <- jangan ditempel ke chat
#   FTP_DIR=htdocs          (opsional, default htdocs)
set -euo pipefail
cd "$(dirname "$0")/.."
[ -f .env.ftp ] || { echo "Buat file .env.ftp dulu (lihat komentar di deploy/upload.sh)." >&2; exit 1; }
set -a; . ./.env.ftp; set +a
: "${FTP_HOST:?}" "${FTP_USER:?}" "${FTP_PASS:?}"
# Argumen opsional: folder sumber (default htdocs) dan subfolder tujuan, mis. versi arsip:
#   bash deploy/upload.sh /tmp/tugas/htdocs tugas   -> ftp://.../htdocs/tugas/
SRC="${1:-htdocs}"
DIR="${FTP_DIR:-htdocs}${2:+/$2}"

# Password lewat file netrc sementara, tidak muncul di daftar proses atau log.
NETRC="$(mktemp)"; trap 'rm -f "$NETRC"' EXIT
chmod 600 "$NETRC"
printf 'machine %s login %s password %s\n' "$FTP_HOST" "$FTP_USER" "$FTP_PASS" > "$NETRC"

n=0
while IFS= read -r -d '' f; do
  rel="${f#"$SRC"/}"
  curl -sS --fail --ftp-create-dirs --netrc-file "$NETRC" -T "$f" "ftp://$FTP_HOST/$DIR/$rel"
  n=$((n + 1)); echo "  terunggah: $rel"
done < <(find "$SRC" -type f -print0)
echo "Selesai: $n file ke ftp://$FTP_HOST/$DIR/"
