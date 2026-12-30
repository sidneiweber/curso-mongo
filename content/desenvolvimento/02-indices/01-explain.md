+++
title = "Criando índices e lendo o explain"
weight = 1
description = "Como saber se uma consulta usa índice."
+++

## Antes

```js
db.pedidos.find({ cliente_id: 1 }).explain("executionStats")
```

Observe:

| Campo | Significado |
|---|---|
| `winningPlan.stage` | `COLLSCAN` = leu tudo; `IXSCAN` = usou índice |
| `nReturned` | documentos devolvidos |
| `totalKeysExamined` | entradas de índice lidas |
| `totalDocsExamined` | documentos lidos |
| `executionTimeMillis` | tempo |

O ideal é `totalDocsExamined` próximo de `nReturned`.

## Criando, listando e removendo

```js
db.pedidos.createIndex({ cliente_id: 1 })
db.pedidos.find({ cliente_id: 1 }).explain("executionStats")
db.pedidos.getIndexes()
db.pedidos.hideIndex("cliente_id_1")     // testa o efeito de remover
db.pedidos.unhideIndex("cliente_id_1")
db.pedidos.dropIndex("cliente_id_1")
```

## Índices compostos e a regra ESR

A ordem dos campos importa. Uma boa regra é **E**quality, **S**ort, **R**ange: primeiro os
campos comparados por igualdade, depois os de ordenação, por último os de faixa.

```js
// filtro: status = X e total > N; ordenação: data
db.pedidos.createIndex({ status: 1, data: -1, total: 1 })
db.pedidos.find({ status: "entregue", total: { $gt: 100 } }).sort({ data: -1 })
```

Um índice `{ a, b, c }` também atende consultas por `a` e por `a, b` (prefixos).

## Consulta coberta

Se o filtro e a projeção só usam campos do índice, o documento nem é lido:

```js
db.clientes.createIndex({ uf: 1, nome: 1 })
db.clientes.find({ uf: "PR" }, { _id: 0, nome: 1 }).explain("executionStats")  // totalDocsExamined: 0
```

{{% notice note "Custo" %}}
Cada índice ocupa memória e disco e deixa as escritas mais lentas. Crie os que as consultas
usam e remova os ociosos (`db.pedidos.aggregate([{ $indexStats: {} }])`).
{{% /notice %}}

Para testar com volume, gere dados com o
[mgodatagen]({{% relref "/desenvolvimento/07-dados-de-teste" %}}).
