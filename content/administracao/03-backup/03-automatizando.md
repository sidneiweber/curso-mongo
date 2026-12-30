+++
title = "Automatizando"
weight = 3
description = "Script com rotação e envio para o S3."
+++

O script [`lab/backup.sh`](https://github.com/sidneiweber/curso-mongo/blob/main/lab/backup.sh)
foi inspirado no [mongo-s3-backup](https://github.com/mondora/mongo-s3-backup). Ele faz o dump
compactado, envia opcionalmente para o S3 e apaga os arquivos locais antigos.

Cuidados que um script de backup deve ter:

- **parar no primeiro erro** (`set -euo pipefail`), para não enviar arquivo incompleto;
- **não expor a senha** na lista de processos;
- arquivos legíveis só pelo dono (`umask 077`);
- **rotação**, para não encher o disco.

## Usuário de backup

```js
use admin
db.createUser({ user: "backup", pwd: passwordPrompt(), roles: [ "backup" ] })
```

## Agendando

`/etc/mongodb-backup.env` (modo `600`):

```bash
MONGO_URI=mongodb://backup:SENHA@localhost:27017/?authSource=admin
S3_BUCKET=meus-backups
OPLOG=1
```

`/etc/cron.d/mongodb-backup`:

```text
0 2 * * * root set -a; . /etc/mongodb-backup.env; /usr/local/bin/backup.sh >> /var/log/mongodb-backup.log 2>&1
```

`OPLOG=1` só funciona em replica set. Para o S3, configure o AWS CLI com uma credencial que
apenas **grave** no bucket e use regras de ciclo de vida para expirar os backups antigos.

{{% notice tip %}}
Agende também um **teste de restauração** periódico e um alerta se o backup não rodar.
{{% /notice %}}
