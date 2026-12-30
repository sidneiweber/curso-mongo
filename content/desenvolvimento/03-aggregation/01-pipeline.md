+++
title = "O pipeline"
weight = 1
description = "Estágios, agrupamentos e relatórios."
+++

Uma agregação é uma **sequência de estágios**; a saída de um é a entrada do próximo.

| Estágio | SQL |
|---|---|
| `$match` | `WHERE` / `HAVING` |
| `$group` | `GROUP BY` |
| `$project` / `$set` | `SELECT` / colunas calculadas |
| `$sort`, `$limit`, `$skip` | `ORDER BY`, `LIMIT`, `OFFSET` |
| `$unwind` | "uma linha por elemento do array" |
| `$lookup` | `LEFT JOIN` |

## Faturamento por cliente

```js
db.pedidos.aggregate([
  { $match: { status: { $ne: "cancelado" } } },
  { $group: { _id: "$cliente_id", pedidos: { $sum: 1 }, total: { $sum: "$total" } } },
  { $sort: { total: -1 } }
])
```

## Produtos mais vendidos

```js
db.pedidos.aggregate([
  { $match: { status: { $ne: "cancelado" } } },
  { $unwind: "$itens" },
  { $group: {
      _id: "$itens.nome",
      unidades: { $sum: "$itens.qtd" },
      receita:  { $sum: { $multiply: ["$itens.qtd", "$itens.preco"] } }
  } },
  { $sort: { unidades: -1 } },
  { $limit: 3 }
])
```

## Por mês

```js
db.pedidos.aggregate([
  { $group: {
      _id: { $dateTrunc: { date: "$data", unit: "month" } },
      total: { $sum: "$total" }
  } },
  { $sort: { _id: 1 } },
  { $project: { _id: 0, mes: { $dateToString: { format: "%m/%Y", date: "$_id" } }, total: 1 } }
])
```

## Vários resultados de uma vez

```js
db.produtos.aggregate([
  { $facet: {
      porCategoria: [ { $sortByCount: "$categoria" } ],
      faixasDePreco: [ { $bucket: { groupBy: "$preco", boundaries: [0, 200, 1000, 10000], output: { qtd: { $sum: 1 } } } } ]
  } }
])
```

## Acumulado

```js
db.pedidos.aggregate([
  { $setWindowFields: {
      sortBy: { data: 1 },
      output: { acumulado: { $sum: "$total", window: { documents: ["unbounded", "current"] } } }
  } },
  { $project: { data: 1, total: 1, acumulado: 1 } }
])
```

{{% notice tip "Desempenho" %}}
Coloque `$match` (e `$sort`) **no começo**, onde podem usar índices. Cada estágio tem limite
de 100 MB de memória; acima disso o MongoDB usa disco (padrão desde a 6.0), o que é mais lento.
{{% /notice %}}

{{% notice note "E o Map-Reduce?" %}}
Está obsoleto desde a 5.0. Use agregações.
{{% /notice %}}
