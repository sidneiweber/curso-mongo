+++
title = "Exercícios"
weight = 9
description = "Pratique com a base loja."
+++

Recarregue a base antes de começar (`docker exec curso-mongo mongosh --quiet loja /lab/seed.js`) e tente
resolver antes de abrir o gabarito.

## 1. Busca por status

Faça `find({ status: "pago" }).sort({ data: -1 })` usar índice e não ordenar em memória.

{{% expand title="Gabarito" %}}
```js
db.pedidos.createIndex({ status: 1, data: -1 })
db.pedidos.find({ status: "pago" }).sort({ data: -1 }).explain("executionStats")
```
{{% /expand %}}

## 2. E-mail único

Impeça dois clientes com o mesmo e-mail.

{{% expand title="Gabarito" %}}
```js
db.clientes.createIndex({ email: 1 }, { unique: true })
```
{{% /expand %}}

## 3. Só o que está à venda

Crie um índice de categoria e preço apenas para produtos com estoque.

{{% expand title="Gabarito" %}}
```js
db.produtos.createIndex({ categoria: 1, preco: 1 }, { partialFilterExpression: { estoque: { $gt: 0 } } })
```
{{% /expand %}}

