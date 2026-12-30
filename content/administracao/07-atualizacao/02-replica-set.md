+++
title = "Na prática: 8.0 para 9.0"
weight = 2
description = "Atualização de um replica set membro a membro."
+++

Atualize os **secundários** um a um e o primário por último. Sempre há maioria no ar.

## Subindo o replica set 8.0

```bash
cd lab
docker compose -f compose-upgrade.yaml up -d
docker compose -f compose-upgrade.yaml exec mongo1 mongosh
```

```js
rs.initiate({ _id: "rs0", members: [
  { _id: 0, host: "mongo1:27017", priority: 2 },
  { _id: 1, host: "mongo2:27017" },
  { _id: 2, host: "mongo3:27017" }
] })
```

## Secundários

```bash
V2=9 docker compose -f compose-upgrade.yaml up -d mongo2
# espere voltar a SECONDARY em rs.status()
V2=9 V3=9 docker compose -f compose-upgrade.yaml up -d mongo3
```

## Primário

No `mongo1`, ceda o posto e só então troque a imagem:

```js
rs.stepDown()
```

```bash
V1=9 V2=9 V3=9 docker compose -f compose-upgrade.yaml up -d mongo1
```

## Elevando o FCV

Depois do período de observação, no primário:

```js
db.adminCommand({ setFeatureCompatibilityVersion: "9.0", confirm: true })
```

## Em servidores Linux

Em cada membro, na mesma ordem: pare o `mongod`, aponte o repositório apt para a nova série,
instale os pacotes, inicie e confira `rs.status()` antes de seguir para o próximo.

Ao terminar o laboratório: `docker compose -f compose-upgrade.yaml down -v`.
