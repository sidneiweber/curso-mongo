+++
title = "Exercícios"
weight = 9
description = "Pratique com a base loja."
+++

Recarregue a base antes de começar (`docker exec curso-mongo mongosh --quiet loja /lab/seed.js`) e tente
resolver antes de abrir o gabarito.

## 1. Clientes de Curitiba

Liste só o nome e o e-mail, sem o `_id`.

{{% expand title="Gabarito" %}}
```js
db.clientes.find({ cidade: "Curitiba" }, { _id: 0, nome: 1, email: 1 })
```
{{% /expand %}}

## 2. Os dois produtos mais baratos

Considere apenas os que têm estoque.

{{% expand title="Gabarito" %}}
```js
db.produtos.find({ estoque: { $gt: 0 } }).sort({ preco: 1 }).limit(2)
```
{{% /expand %}}

## 3. Reajuste

Aumente em 10% o preço de todos os periféricos.

{{% expand title="Gabarito" %}}
```js
db.produtos.updateMany({ categoria: "perifericos" }, { $mul: { preco: 1.1 } })
```
{{% /expand %}}

## 4. Limpeza

Remova os pedidos cancelados, conferindo antes quantos são.

{{% expand title="Gabarito" %}}
```js
db.pedidos.countDocuments({ status: "cancelado" })
db.pedidos.deleteMany({ status: "cancelado" })
```
{{% /expand %}}

## 5. Contador de acessos

Some 1 ao contador da página "inicio", criando o documento se não existir.

{{% expand title="Gabarito" %}}
```js
db.paginas.updateOne({ _id: "inicio" }, { $inc: { acessos: 1 } }, { upsert: true })
```
{{% /expand %}}

