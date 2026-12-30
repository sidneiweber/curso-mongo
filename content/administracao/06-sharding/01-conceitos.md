+++
title = "Arquitetura"
weight = 1
description = "Shards, config servers e mongos."
+++

```text
            aplicação
                │
          ┌─────▼─────┐        ┌────────────────┐
          │  mongos   │◄──────►│ config servers │
          └─┬───────┬─┘        └────────────────┘
      ┌─────▼──┐ ┌──▼─────┐
      │ shard1 │ │ shard2 │   (cada um é um replica set)
      └────────┘ └────────┘
```

| Componente | Papel |
|---|---|
| **shard** | guarda uma parte dos dados |
| **config servers** | guardam o mapa: onde está cada parte |
| **mongos** | roteador; é com ele que a aplicação conversa |

{{% notice warning "Última alternativa" %}}
Sharding aumenta muito a complexidade. Antes, verifique consultas e índices, a modelagem e um
servidor maior. Replicar resolve **disponibilidade**; particionar resolve **capacidade**.
{{% /notice %}}

## A chave de shard

É o que define o desempenho. Uma boa chave:

- tem **muitos valores distintos**, bem distribuídos;
- **não é sempre crescente** (data ou ObjectId concentram as escritas em um shard) — ou usa
  `hashed`;
- **aparece nas consultas**, para o `mongos` ir a um shard só em vez de perguntar a todos.
