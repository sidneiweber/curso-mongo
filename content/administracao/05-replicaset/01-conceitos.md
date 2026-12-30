+++
title = "Conceitos"
weight = 1
description = "Primário, secundários, eleição e oplog."
+++

```text
                 aplicação
                     │ escritas
              ┌──────▼──────┐
              │  PRIMARY    │
              └──┬───────┬──┘
        replicação (oplog)
          ┌──────▼──┐ ┌──▼──────┐
          │SECONDARY│ │SECONDARY│
          └─────────┘ └─────────┘
```

- Só o **primário** recebe escritas. Os secundários aplicam o **oplog** (registro das
  operações) de forma assíncrona.
- Os membros trocam *heartbeats* a cada 2 s. Se o primário sumir, há uma **eleição**, que leva
  em geral alguns segundos.
- Eleger exige **maioria** dos votos. Por isso use número **ímpar** de membros: três é o
  mínimo recomendado. São até 50 membros, sendo 7 com voto.
- Coloque cada membro em uma máquina (ou zona) diferente.

Um **árbitro** vota mas não guarda dados. Evite: três membros com dados são mais seguros.

## Ler dos secundários

Por padrão, lê-se do primário. A preferência de leitura pode ser `secondaryPreferred`,
`nearest` etc. — aceitando que o dado pode estar **atrasado** (*replication lag*).

```js
db.getMongo().setReadPref("secondaryPreferred")
```
