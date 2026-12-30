#!/usr/bin/env bash
# Inicia o replica set, cria os usuários e os índices. Executar uma única vez.
set -euo pipefail
cd "$(dirname "$0")"
set -a; . ./.env; set +a

mongo1() { docker compose exec -T -e ADMIN_SENHA -e APP_SENHA -e BACKUP_SENHA mongo1 mongosh --quiet "$@"; }

until mongo1 --eval 'db.runCommand({ping: 1})' >/dev/null 2>&1; do sleep 2; done

# A exceção de localhost permite iniciar o replica set e criar o primeiro usuário.
mongo1 --eval 'rs.initiate({_id: "rs0", members: [
  {_id: 0, host: "mongo1:27017"}, {_id: 1, host: "mongo2:27017"}, {_id: 2, host: "mongo3:27017"}]})'
until mongo1 --eval 'quit(db.hello().isWritablePrimary ? 0 : 1)' 2>/dev/null; do sleep 2; done

mongo1 --eval 'db.getSiblingDB("admin").createUser({user: "admin", pwd: process.env.ADMIN_SENHA, roles: ["root"]})'
mongo1 -u admin -p "$ADMIN_SENHA" --authenticationDatabase admin /projeto/init.js
echo "pronto. Suba a API com: docker compose --profile api up -d"
