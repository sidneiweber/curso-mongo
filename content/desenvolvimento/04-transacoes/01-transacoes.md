+++
title = "Transações"
weight = 1
description = "Atomicidade em vários documentos."
+++

Uma escrita em **um documento** é sempre atômica. Para vários documentos há **transações
ACID**, que exigem replica set (o laboratório já é um).

```js
const sessao = db.getMongo().startSession()
const loja = sessao.getDatabase("loja")

sessao.withTransaction(() => {
  const r = loja.produtos.updateOne(
    { _id: 2, estoque: { $gte: 2 } },
    { $inc: { estoque: -2 } }
  )
  if (r.modifiedCount === 0) throw new Error("sem estoque")

  loja.pedidos.insertOne({
    cliente_id: 4, data: new Date(), status: "pago",
    itens: [ { produto_id: 2, nome: "Mouse sem fio", qtd: 2, preco: 120 } ],
    total: 240
  })
})

sessao.endSession()
```

Se algo falhar dentro da função, **nada** é gravado. `withTransaction` também repete a
transação em erros temporários, como conflito de escrita.

{{% notice tip %}}
Mantenha transações **curtas** (o limite padrão é de 60 segundos). Se precisa delas o tempo
todo, talvez os dados devessem estar no mesmo documento.
{{% /notice %}}

## Write concern e read concern

- **write concern** define quantos membros precisam confirmar a escrita. O padrão é
  `"majority"`: o dado sobrevive à queda do primário.
- **read concern** define quão confirmado é o dado lido (`local`, `majority`, `snapshot`).

```js
db.pedidos.insertOne({ _id: 2000, total: 1 }, { writeConcern: { w: "majority", wtimeout: 5000 } })
```
