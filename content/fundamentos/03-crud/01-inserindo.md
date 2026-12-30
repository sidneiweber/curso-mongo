+++
title = "Inserindo documentos"
weight = 1
description = "insertOne, insertMany e erros de chave duplicada."
+++

## Um documento

```js
db.clientes.insertOne({
  nome: "Elisa Rocha",
  email: "elisa@exemplo.com",
  cidade: "Florianópolis",
  uf: "SC",
  desde: new Date()
})
```

A resposta traz `acknowledged: true` e o `insertedId` gerado.

## Vários documentos

```js
db.produtos.insertMany([
  { _id: 7, nome: "Webcam",   categoria: "perifericos", preco: 210, estoque: 9 },
  { _id: 8, nome: "Headset",  categoria: "perifericos", preco: 280, estoque: 15 }
])
```

Por padrão o `insertMany` é **ordenado**: no primeiro erro, para. Com `ordered: false`, ele
tenta todos e informa os que falharam:

```js
try {
  db.produtos.insertMany(
    [ { _id: 7, nome: "Repetido" }, { _id: 9, nome: "Hub USB", preco: 90, estoque: 30 } ],
    { ordered: false }
  )
} catch (e) {
  print(e.message)   // E11000 duplicate key error ... _id: 7
}
db.produtos.findOne({ _id: 9 })   // este entrou
```

{{% notice note %}}
Os métodos antigos `insert()` e `save()`, comuns em tutoriais, estão obsoletos.
{{% /notice %}}
