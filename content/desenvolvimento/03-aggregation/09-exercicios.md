+++
title = "Exercícios"
weight = 9
description = "Pratique com a base loja."
+++

Recarregue a base antes de começar (`docker exec curso-mongo mongosh --quiet loja /lab/seed.js`) e tente
resolver antes de abrir o gabarito.

## 1. Clientes por estado

Quantos clientes há em cada UF, do maior para o menor?

{{% expand title="Gabarito" %}}
```js
db.clientes.aggregate([ { $sortByCount: "$uf" } ])
```
{{% /expand %}}

## 2. Ticket médio

Valor médio dos pedidos não cancelados.

{{% expand title="Gabarito" %}}
```js
db.pedidos.aggregate([
  { $match: { status: { $ne: "cancelado" } } },
  { $group: { _id: null, media: { $avg: "$total" } } }
])
```
{{% /expand %}}

## 3. Quem gastou mais

Nome e total do cliente que mais comprou.

{{% expand title="Gabarito" %}}
```js
db.pedidos.aggregate([
  { $match: { status: { $ne: "cancelado" } } },
  { $group: { _id: "$cliente_id", total: { $sum: "$total" } } },
  { $sort: { total: -1 } },
  { $limit: 1 },
  { $lookup: { from: "clientes", localField: "_id", foreignField: "_id", as: "cliente" } },
  { $project: { _id: 0, total: 1, nome: { $first: "$cliente.nome" } } }
])
```
{{% /expand %}}

## 4. Encalhados

Produtos que nunca foram vendidos.

{{% expand title="Gabarito" %}}
```js
db.produtos.aggregate([
  { $lookup: { from: "pedidos", localField: "_id", foreignField: "itens.produto_id", as: "vendas" } },
  { $match: { vendas: { $size: 0 } } },
  { $project: { nome: 1 } }
])
```
{{% /expand %}}

