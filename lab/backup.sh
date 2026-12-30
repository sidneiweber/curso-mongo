#!/usr/bin/env bash
# Backup do MongoDB com mongodump, rotação local e envio opcional para o S3.
#
# Variáveis:
#   MONGO_URI   obrigatória; ex.: mongodb://backup:senha@db:27017/?authSource=admin
#   DESTINO     diretório local (padrão: /var/backups/mongodb)
#   RETENCAO    dias de retenção local (padrão: 7)
#   S3_BUCKET   se definida, copia o arquivo para s3://$S3_BUCKET/mongodb/
#   OPLOG       1 = usa --oplog (somente em replica set)
set -euo pipefail
umask 077

: "${MONGO_URI:?defina MONGO_URI}"
DESTINO=${DESTINO:-/var/backups/mongodb}
RETENCAO=${RETENCAO:-7}
ARQUIVO="$DESTINO/mongodb-$(date +%Y%m%d-%H%M%S).archive.gz"

log() { echo "[$(date '+%F %T')] $*"; }

mkdir -p "$DESTINO"

# A URI (com a senha) vai num arquivo temporário para não aparecer no "ps".
CONFIG=$(mktemp)
trap 'rm -f "$CONFIG" "$ARQUIVO.parcial"' EXIT
printf 'uri: "%s"\n' "$MONGO_URI" > "$CONFIG"

OPCOES=(--config="$CONFIG" --archive="$ARQUIVO.parcial" --gzip)
[[ ${OPLOG:-0} == 1 ]] && OPCOES+=(--oplog)

log "iniciando mongodump"
mongodump "${OPCOES[@]}"
mv "$ARQUIVO.parcial" "$ARQUIVO"
log "gerado $ARQUIVO ($(du -h "$ARQUIVO" | cut -f1))"

if [[ -n ${S3_BUCKET:-} ]]; then
  aws s3 cp --only-show-errors "$ARQUIVO" "s3://$S3_BUCKET/mongodb/"
  log "enviado para s3://$S3_BUCKET/mongodb/"
fi

find "$DESTINO" -name 'mongodb-*.archive.gz' -mtime "+$RETENCAO" -delete
log "backup concluído"
