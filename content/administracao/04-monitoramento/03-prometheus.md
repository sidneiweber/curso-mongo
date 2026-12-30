+++
title = "Prometheus e Grafana"
weight = 3
description = "Painel de métricas no laboratório."
+++

```bash
cd lab/monitoramento
docker compose up -d
```

| Serviço | Endereço |
|---|---|
| Prometheus | <http://localhost:9091> |
| Grafana | <http://localhost:3001> (`admin` / `admin`, troque no primeiro acesso) |

O [mongodb_exporter](https://github.com/percona/mongodb_exporter) lê as métricas do MongoDB,
o Prometheus as coleta e o Grafana (com a fonte de dados já configurada) desenha.

## Consultas para começar

Em **Explore**, no Grafana:

```text
mongodb_up
mongodb_connections{state="current"}
rate(mongodb_op_counters_total[1m])
mongodb_mongod_wiredtiger_cache_bytes
```

Alertas essenciais: banco fora (`mongodb_up == 0`), disco quase cheio, atraso de replicação e
conexões perto do limite.

{{% notice warning %}}
O laboratório não tem senha. Em produção, crie um usuário com o papel `clusterMonitor` para o
exporter e proteja o Prometheus e o Grafana.
{{% /notice %}}
