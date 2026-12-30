+++
title = "Junções com "
weight = 2
description = "O LEFT JOIN do MongoDB."
+++

O `$lookup` busca documentos de outra coleção e os coloca em um **array**. Como no
`LEFT JOIN`, quem não tem correspondência continua no resultado, com o array vazio.

```js
db.clientes.aggregate([
  { $lookup: {
      from: "pedidos",              // coleção consultada
      localField: "_id",            // campo daqui
      foreignField: "cliente_id",   // campo de lá
      as: "pedidos"                 // nome do array resultante
  } },
  { $project: { nome: 1, "pedidos._id": 1, "pedidos.total": 1 } }
])
```

Diego aparece com `pedidos: []`.

## Juntando um único documento

```js
db.pedidos.aggregate([
  { $lookup: { from: "clientes", localField: "cliente_id", foreignField: "_id", as: "cliente" } },
  { $unwind: "$cliente" },          // array de 1 elemento vira objeto (e vira INNER JOIN)
  { $project: { total: 1, "cliente.nome": 1 } }
])
```

Para manter pedidos sem cliente: `{ $unwind: { path: "$cliente", preserveNullAndEmptyArrays: true } }`.

## Filtrando o lado juntado

```js
db.clientes.aggregate([
  { $lookup: {
      from: "pedidos",
      localField: "_id",
      foreignField: "cliente_id",
      pipeline: [
        { $match: { status: "entregue" } },
        { $sort: { data: -1 } },
        { $limit: 3 }
      ],
      as: "entregues"
  } },
  { $match: { entregues: { $ne: [] } } }   // só quem tem pedido entregue
])
```

{{% notice warning %}}
Crie índice no `foreignField` (aqui, `pedidos.cliente_id`), senão cada documento de entrada
varre a outra coleção. E se toda consulta precisa de `$lookup`, reveja a
[modelagem]({{% relref "/desenvolvimento/01-modelagem" %}}).
{{% /notice %}}

No Compass, a aba **Aggregations** monta o `$lookup` visualmente e exporta o código para
várias linguagens.
