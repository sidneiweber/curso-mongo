+++
title = "Montando na prática"
weight = 2
description = "Três membros, failover e manutenção."
+++

## Laboratório

```bash
cd curso-mongo/lab
docker compose -f compose-replicaset.yaml up -d
docker compose -f compose-replicaset.yaml exec mongo1 mongosh
```

```js
rs.initiate({
  _id: "rs0",
  members: [
    { _id: 0, host: "mongo1:27017", priority: 2 },
    { _id: 1, host: "mongo2:27017" },
    { _id: 2, host: "mongo3:27017" }
  ]
})
rs.status().members.map(m => `${m.name} ${m.stateStr}`)
```

## Testando o failover

```bash
docker compose -f compose-replicaset.yaml stop mongo1
docker compose -f compose-replicaset.yaml exec mongo2 mongosh --eval 'rs.status().members.map(m => m.name + " " + m.stateStr)'
docker compose -f compose-replicaset.yaml start mongo1
```

Um dos outros assume. Quando o `mongo1` volta, recupera o que perdeu e, por ter prioridade
maior, retoma o posto.

## Comandos do dia a dia

```js
rs.conf()
rs.add("mongo4:27017")
rs.remove("mongo4:27017")
rs.stepDown()                        // o primário cede o posto (manutenção)
rs.printReplicationInfo()            // janela do oplog
rs.printSecondaryReplicationInfo()   // atraso dos secundários
```

## String de conexão

```text
mongodb://mongo1:27017,mongo2:27017,mongo3:27017/loja?replicaSet=rs0
```

O driver descobre o primário e acompanha o failover.

## Em produção

Em cada servidor, o mesmo nome de replica set e um **keyfile** idêntico (ou certificados
x.509) para os membros se autenticarem:

```bash
openssl rand -base64 756 | sudo tee /etc/mongodb.key > /dev/null
sudo chown mongodb:mongodb /etc/mongodb.key && sudo chmod 400 /etc/mongodb.key
```

```yaml
net:
  bindIp: 127.0.0.1,db01.exemplo.com
replication:
  replSetName: rs0
security:
  keyFile: /etc/mongodb.key      # também liga a autorização
```

Use **nomes DNS**, não IPs, na configuração.
