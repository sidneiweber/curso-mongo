+++
title = "Exercícios"
weight = 9
description = "Pratique com a base loja."
+++

Recarregue a base antes de começar (`docker exec curso-mongo mongosh --quiet loja /lab/seed.js`) e tente
resolver antes de abrir o gabarito.

## 1. Cancelamento

Cancele o pedido 1005 e devolva os itens ao estoque, tudo ou nada.

{{% expand title="Gabarito" %}}
```js
const s = db.getMongo().startSession()
const l = s.getDatabase("loja")
s.withTransaction(() => {
  const p = l.pedidos.findOneAndUpdate({ _id: 1005, status: { $ne: "cancelado" } }, { $set: { status: "cancelado" } })
  if (!p) throw new Error("pedido inexistente ou já cancelado")
  for (const i of p.itens) l.produtos.updateOne({ _id: i.produto_id }, { $inc: { estoque: i.qtd } })
})
s.endSession()
```
{{% /expand %}}

