+++
title = "Arrays"
weight = 2
description = "Buscar e alterar listas dentro dos documentos."
+++

## Buscando

```js
db.produtos.find({ tags: "hdmi" })                      // contém
db.produtos.find({ tags: { $all: ["hdmi", "ips"] } })   // contém todas
db.produtos.find({ tags: { $size: 2 } })                // tem exatamente 2
```

### `$elemMatch`: as condições no mesmo elemento

```js
// algum item com qtd >= 3 E algum item (talvez outro) com preco >= 300: acha o pedido 1005
db.pedidos.find({ "itens.qtd": { $gte: 3 }, "itens.preco": { $gte: 300 } })

// UM MESMO item com qtd >= 3 e preco >= 300: nenhum pedido
db.pedidos.find({ itens: { $elemMatch: { qtd: { $gte: 3 }, preco: { $gte: 300 } } } })
```

## Alterando

| Operador | Efeito |
|---|---|
| `$push` | adiciona ao fim |
| `$addToSet` | adiciona se ainda não existir |
| `$pull` | remove os que casam com a condição |
| `$pop` | remove o primeiro (`-1`) ou o último (`1`) |

```js
db.produtos.updateOne({ _id: 1 }, { $push: { tags: "rgb" } })
db.produtos.updateOne({ _id: 1 }, { $addToSet: { tags: { $each: ["usb", "gamer"] } } })
db.produtos.updateOne({ _id: 1 }, { $pull: { tags: "rgb" } })

// mantém só os 3 últimos acessos
db.clientes.updateOne(
  { _id: 1 },
  { $push: { acessos: { $each: [new Date()], $slice: -3 } } }
)
```

## Alterando um elemento específico

```js
// $ = o elemento que casou com o filtro
db.pedidos.updateOne({ _id: 1001, "itens.produto_id": 6 }, { $set: { "itens.$.qtd": 3 } })

// $[] = todos os elementos
db.pedidos.updateOne({ _id: 1001 }, { $set: { "itens.$[].conferido": true } })

// $[nome] = os que atendem a arrayFilters
db.pedidos.updateMany(
  {},
  { $set: { "itens.$[i].destaque": true } },
  { arrayFilters: [ { "i.preco": { $gte: 1000 } } ] }
)
```

{{% notice tip %}}
Alterar itens não recalcula o `total` sozinho. Atualize os dois na mesma operação — em um
único documento ela é atômica.
{{% /notice %}}
