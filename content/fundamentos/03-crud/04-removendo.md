+++
title = "Removendo"
weight = 4
description = "deleteOne, deleteMany, drop e bulkWrite."
+++

```js
db.pedidos.deleteOne({ _id: 1004 })
db.pedidos.deleteMany({ status: "cancelado" })
```

{{% notice warning "Confira antes de apagar" %}}
`deleteMany({})` apaga **todos** os documentos, sem pedir confirmação. Rode antes o mesmo
filtro com `find` ou `countDocuments`.
{{% /notice %}}

## Apagando coleções e bancos

```js
db.pedidos.drop()      // remove a coleção e os índices
db.dropDatabase()      // remove o banco atual
```

`drop()` é muito mais rápido que `deleteMany({})`, mas leva os índices junto.

## Várias operações de uma vez

```js
db.produtos.bulkWrite([
  { insertOne: { document: { _id: 20, nome: "Suporte", preco: 80 } } },
  { updateOne: { filter: { _id: 20 }, update: { $set: { estoque: 10 } } } },
  { deleteOne: { filter: { _id: 20 } } }
])
```

## Expiração automática

Para sessões, tokens e logs temporários, deixe o banco apagar com um
[índice TTL]({{% relref "/desenvolvimento/02-indices/02-tipos" %}}).
