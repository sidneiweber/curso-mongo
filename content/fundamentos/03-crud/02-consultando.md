+++
title = "Consultando"
weight = 2
description = "find, filtros, projeção, ordenação e paginação."
+++

`find(filtro, projeção)` devolve um **cursor**; `findOne` devolve um documento ou `null`.

```js
db.clientes.find()                          // SELECT * FROM clientes
db.clientes.find({ uf: "PR" })              // WHERE uf = 'PR'
db.clientes.find({ uf: "PR", cidade: "Curitiba" })   // AND
db.clientes.findOne({ _id: 2 })
```

## Projeção: quais campos voltam

```js
db.clientes.find({ uf: "PR" }, { nome: 1, email: 1 })           // _id vem junto
db.clientes.find({ uf: "PR" }, { nome: 1, email: 1, _id: 0 })
db.clientes.find({}, { email: 0 })                              // tudo menos o e-mail
```

Não misture inclusão e exclusão na mesma projeção (a exceção é o `_id`).

## Ordenar, limitar, pular

```js
db.produtos.find().sort({ preco: -1 }).limit(3)          // 3 mais caros
db.produtos.find().sort({ nome: 1 }).skip(2).limit(2)    // "página 2"
```

{{% notice tip "Paginação em coleções grandes" %}}
`skip` precisa percorrer tudo o que pula. Para listas longas, filtre a partir do último
valor visto: `find({ _id: { $gt: ultimoId } }).sort({ _id: 1 }).limit(20)`.
{{% /notice %}}

## Contar e valores distintos

```js
db.pedidos.countDocuments({ status: "entregue" })
db.produtos.estimatedDocumentCount()        // rápido, usa metadados
db.produtos.distinct("categoria")
```

## Campos aninhados

Use a **notação de ponto**, entre aspas:

```js
db.produtos.find({ "specs.ram": 16 })
db.pedidos.find({ "itens.produto_id": 1 })   // algum item do pedido
```
