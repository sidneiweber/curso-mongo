+++
title = "Atualizando"
weight = 3
description = "updateOne, updateMany, operadores e upsert."
+++

`updateOne(filtro, alteração)` altera o **primeiro** documento encontrado; `updateMany`, todos.
A alteração usa **operadores**:

| Operador | Efeito |
|---|---|
| `$set` | define o valor de campos |
| `$unset` | remove campos |
| `$inc` | soma (ou subtrai) |
| `$mul` | multiplica |
| `$rename` | renomeia um campo |
| `$min` / `$max` | só altera se o novo valor for menor/maior |
| `$currentDate` | grava a data atual |

```js
db.produtos.updateOne({ _id: 1 }, { $set: { preco: 330 } })
db.produtos.updateOne({ _id: 1 }, { $inc: { estoque: -1 } })
db.produtos.updateMany({ categoria: "monitores" }, { $mul: { preco: 0.9 } })
db.produtos.updateOne({ _id: 2 }, { $set: { "specs.cor": "preto" }, $currentDate: { alterado_em: true } })
db.clientes.updateMany({}, { $rename: { desde: "cliente_desde" } })
```

A resposta informa `matchedCount` (encontrados) e `modifiedCount` (realmente alterados).

## Baseado em outro campo

Passando um **pipeline** (um array), dá para calcular a partir do próprio documento:

```js
db.produtos.updateMany({}, [ { $set: { valor_em_estoque: { $multiply: ["$preco", "$estoque"] } } } ])
```

## upsert: atualiza ou insere

```js
db.contadores.updateOne(
  { _id: "visitas" },
  { $inc: { total: 1 } },
  { upsert: true }
)
```

## Devolvendo o documento

`findOneAndUpdate` altera e devolve o documento em uma única operação **atômica** — útil para
filas e sequências:

```js
db.contadores.findOneAndUpdate(
  { _id: "pedido" },
  { $inc: { seq: 1 } },
  { upsert: true, returnDocument: "after" }
)
```

## Substituindo o documento inteiro

`replaceOne` troca o documento todo (mantém o `_id`). Os campos que você não enviar **somem**.

```js
db.clientes.replaceOne({ _id: 4 }, { nome: "Diego A.", uf: "PR" })
db.clientes.findOne({ _id: 4 })
```
