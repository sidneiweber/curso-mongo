+++
title = "Views e resultados materializados"
weight = 3
description = "Reaproveitar agregações."
+++

## View

Consulta salva, calculada **a cada leitura**, somente leitura:

```js
db.createView("vendas_por_cliente", "pedidos", [
  { $match: { status: { $ne: "cancelado" } } },
  { $group: { _id: "$cliente_id", total: { $sum: "$total" } } }
])
db.vendas_por_cliente.find().sort({ total: -1 })
```

## Visão materializada

Grava o resultado em uma coleção, atualizada quando você quiser:

```js
db.pedidos.aggregate([
  { $group: { _id: { $dateTrunc: { date: "$data", unit: "month" } }, total: { $sum: "$total" } } },
  { $merge: { into: "resumo_mensal", whenMatched: "replace", whenNotMatched: "insert" } }
])
db.resumo_mensal.find()
```

`$merge` atualiza a coleção de destino; `$out` **substitui** a coleção inteira. Agende a
execução com cron ou um *job* da aplicação.
