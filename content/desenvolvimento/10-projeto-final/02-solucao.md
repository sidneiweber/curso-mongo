+++
title = "Uma solução"
weight = 2
description = "Subindo, testando e derrubando o primário."
+++

A solução está em
[`lab/projeto`](https://github.com/sidneiweber/curso-mongo/tree/main/lab/projeto).

## Subindo

```bash
cd lab/projeto
cp .env.exemplo .env      # troque as senhas (use apenas letras e números: elas vão na URI)
docker compose up -d
./init.sh
docker compose --profile api up -d --build
```

## Testando

```bash
curl localhost:8080/produtos
curl -X POST localhost:8080/pedidos -d '{"cliente":"ana","produto":1,"qtd":2}'
curl -X POST localhost:8080/pedidos -d '{"cliente":"ana","produto":2,"qtd":99}'   # 409
curl localhost:8080/relatorio
```

## Failover

```bash
docker compose stop mongo1
sleep 15
curl -X POST localhost:8080/pedidos -d '{"cliente":"bia","produto":1,"qtd":1}'
docker compose start mongo1
```

## Backup e restauração

Se o primário mudou, a string com `replicaSet` acha o novo:

```bash
set -a; . ./.env; set +a
docker compose exec -T mongo2 mongodump \
  --uri "mongodb://backup:$BACKUP_SENHA@mongo1,mongo2,mongo3/?replicaSet=rs0&authSource=admin" \
  --oplog --archive --gzip > loja.gz

# confere restaurando em um MongoDB descartável
docker run -d --name restauracao mongo:8
sleep 10
docker exec -i restauracao mongorestore --archive --gzip < loja.gz
docker exec restauracao mongosh loja --quiet --eval 'db.pedidos.countDocuments()'
docker rm -f restauracao
```

## Perguntas para ir além

- Por que o preço é copiado para o item do pedido?
- O que acontece se dois clientes comprarem a última unidade ao mesmo tempo?
- Como você levaria isto para o [Kubernetes]({{% relref "/administracao/09-kubernetes" %}})?

Ao terminar: `docker compose --profile api down -v`.
