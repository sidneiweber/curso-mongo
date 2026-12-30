+++
title = "Exercícios"
weight = 9
description = "Pratique com a base loja."
+++

Recarregue a base antes de começar (`docker exec curso-mongo mongosh --quiet loja /lab/seed.js`) e tente
resolver antes de abrir o gabarito.

## 1. Avaliações

Guarde em cada produto apenas as 3 avaliações mais recentes. Que operadores usar?

{{% expand title="Gabarito" %}}
```js
db.produtos.updateOne(
  { _id: 1 },
  { $push: { avaliacoes: { $each: [ { nota: 5, em: new Date() } ], $sort: { em: -1 }, $slice: 3 } } }
)
```
{{% /expand %}}

## 2. Regra de estoque

Faça o banco recusar produtos com estoque negativo.

{{% expand title="Gabarito" %}}
```js
db.runCommand({
  collMod: "produtos",
  validator: { estoque: { $gte: 0 } }
})
```
{{% /expand %}}

## 3. Foto do cliente

Grave no pedido 1001 o nome e a cidade do cliente (referência estendida).

{{% expand title="Gabarito" %}}
```js
const c = db.clientes.findOne({ _id: 1 })
db.pedidos.updateOne({ _id: 1001 }, { $set: { cliente: { nome: c.nome, cidade: c.cidade } } })
```
{{% /expand %}}

