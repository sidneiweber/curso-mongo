+++
title = "Ativando"
weight = 2
description = "Adicionando shards e particionando coleções."
+++

Com os replica sets no ar (`configReplSet` com `sharding.clusterRole: configsvr`, os shards
com `shardsvr`), inicie o roteador:

```bash
mongos --configdb configReplSet/cfg1:27019,cfg2:27019,cfg3:27019 --bind_ip localhost
```

Em produção, use também keyfile ou x.509 em todos os componentes. Conectado ao `mongos`:

```js
sh.addShard("shard1/s1a:27018,s1b:27018,s1c:27018")
sh.addShard("shard2/s2a:27018,s2b:27018,s2c:27018")

sh.shardCollection("loja.pedidos", { cliente_id: "hashed" })

sh.status()
db.getSiblingDB("loja").pedidos.getShardDistribution()
```

O **balancer** move os dados entre os shards automaticamente.

Errou a chave? Desde a 5.0 é possível trocar, com
`sh.reshardCollection("loja.pedidos", { ... })` — mas é uma operação pesada, que precisa de
espaço livre.

Para experimentar sem montar tudo, o [Atlas](https://www.mongodb.com/atlas) oferece clusters
gerenciados (o plano gratuito é um replica set; sharding é pago).
