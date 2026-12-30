+++
title = "Exercícios"
weight = 9
description = "Pratique com a base loja."
+++

Recarregue a base antes de começar (`docker exec curso-mongo mongosh --quiet loja /lab/seed.js`) e tente
resolver antes de abrir o gabarito.

## 1. HDMI em estoque

Produtos com a tag `hdmi` e estoque maior que zero.

{{% expand title="Gabarito" %}}
```js
db.produtos.find({ tags: "hdmi", estoque: { $gt: 0 } })
```
{{% /expand %}}

## 2. Novembro

Pedidos feitos em novembro de 2026 que não foram cancelados.

{{% expand title="Gabarito" %}}
```js
db.pedidos.find({
  data: { $gte: ISODate("2026-11-01"), $lt: ISODate("2026-12-01") },
  status: { $ne: "cancelado" }
})
```
{{% /expand %}}

## 3. Item caro

Pedidos em que um mesmo item tenha quantidade 2 ou mais e preço acima de 1000.

{{% expand title="Gabarito" %}}
```js
db.pedidos.find({ itens: { $elemMatch: { qtd: { $gte: 2 }, preco: { $gt: 1000 } } } })
```
{{% /expand %}}

## 4. Nomes

Produtos cujo nome começa com "Mo".

{{% expand title="Gabarito" %}}
```js
db.produtos.find({ nome: /^Mo/ })
```
{{% /expand %}}

## 5. Nova tag

Adicione a tag `promocao` aos monitores, sem repetir se o comando rodar duas vezes.

{{% expand title="Gabarito" %}}
```js
db.produtos.updateMany({ categoria: "monitores" }, { $addToSet: { tags: "promocao" } })
```
{{% /expand %}}

