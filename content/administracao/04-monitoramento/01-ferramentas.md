+++
title = "Ferramentas"
weight = 1
description = "mongostat, mongotop e serverStatus."
+++

```bash
mongostat 2          # operações, memória e conexões, a cada 2 s
mongotop 5           # tempo de leitura e escrita por coleção
```

Com autenticação, use um usuário com o papel `clusterMonitor`.

```js
db.serverStatus().connections
db.serverStatus().opcounters
db.stats(1024 * 1024)            // tamanho do banco, em MB
db.pedidos.stats().storageSize
```

## O que acompanhar

- conexões abertas;
- uso do cache do WiredTiger;
- espaço em disco;
- consultas lentas;
- atraso de replicação e janela do oplog.

Para painéis e alertas: **Prometheus + Grafana** com o
[mongodb_exporter](https://github.com/percona/mongodb_exporter), ou o monitoramento do Atlas.
