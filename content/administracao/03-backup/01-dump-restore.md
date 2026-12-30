+++
title = "mongodump e mongorestore"
weight = 1
description = "Backup lógico em BSON."
+++

As **database tools** (`mongodump`, `mongorestore`...) são executadas no terminal, com o
servidor **no ar**. No laboratório, entre no container com `docker exec -it curso-mongo bash`.

## Backup

```bash
mongodump                                             # tudo, na pasta dump/
mongodump --db loja                                   # um banco
mongodump --db loja --collection pedidos              # uma coleção
mongodump --archive=loja.gz --gzip --db loja          # em um arquivo compactado
mongodump --uri "mongodb://admin@db01/?authSource=admin"   # com autenticação
```

## Restauração

```bash
mongorestore dump/
mongorestore --archive=loja.gz --gzip --drop          # apaga cada coleção antes de restaurar
mongorestore --archive=loja.gz --gzip --nsInclude 'loja.pedidos'
```

Sem `--drop`, os documentos são **inseridos** junto com os existentes; os de `_id` repetido
são recusados (não são atualizados).

## Testando sem risco

Restaure em outro banco e compare:

```bash
mongorestore --archive=loja.gz --gzip --nsFrom 'loja.*' --nsTo 'loja_teste.*'
```

```js
db.getSiblingDB("loja_teste").pedidos.countDocuments()
```

## Consistência: oplog

Em um replica set, `--oplog` captura as escritas feitas **durante** o dump, gerando uma foto
consistente. Só vale para o backup completo (sem `--db`):

```bash
mongodump --oplog --archive=completo.gz --gzip
mongorestore --oplogReplay --archive=completo.gz --gzip
```

Com autenticação, o `--oplogReplay` exige permissões além do papel `restore`.

## Quando não basta

`mongodump` é ótimo até algumas dezenas de GB. Acima disso, prefira **snapshots** do volume
(LVM, EBS), o backup do **Atlas** ou o **Ops Manager**, que permitem restauração em um ponto
no tempo. Réplica **não é backup**: um `drop` é replicado na hora.
