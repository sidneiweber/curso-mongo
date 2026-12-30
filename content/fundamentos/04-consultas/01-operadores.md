+++
title = "Operadores"
weight = 1
description = "Comparação, lógica, existência, regex e ."
+++

## Comparação

| Operador | SQL |
|---|---|
| `$eq` / `$ne` | `=` / `<>` |
| `$gt` / `$gte` | `>` / `>=` |
| `$lt` / `$lte` | `<` / `<=` |
| `$in` / `$nin` | `IN` / `NOT IN` |

```js
db.produtos.find({ preco: { $gte: 100, $lte: 500 } })                  // BETWEEN
db.produtos.find({ categoria: { $in: ["monitores", "acessorios"] } })
db.pedidos.find({ data: { $gte: ISODate("2026-11-01"), $lt: ISODate("2026-12-01") } })
```

## Lógicos

```js
db.produtos.find({ $or: [ { estoque: 0 }, { preco: { $gt: 3000 } } ] })
db.produtos.find({ categoria: "perifericos", $or: [ { preco: { $lt: 200 } }, { estoque: { $gt: 30 } } ] })
db.produtos.find({ preco: { $not: { $gt: 1000 } } })
db.produtos.find({ $nor: [ { categoria: "monitores" }, { estoque: 0 } ] })
```

## Existência e tipo

```js
db.produtos.find({ "specs.switch": { $exists: true } })
db.produtos.find({ preco: { $type: "number" } })
```

`{ campo: null }` encontra tanto `null` quanto campos **ausentes**.

## Texto parecido (o `LIKE`)

```js
db.produtos.find({ nome: /^Monitor/ })     // LIKE 'Monitor%'  (usa índice)
db.produtos.find({ nome: /sem fio/i })     // LIKE '%sem fio%' sem diferenciar maiúsculas
```

Expressões sem âncora `^` ou com a opção `i` não aproveitam bem os índices.

## Comparando dois campos

```js
db.pedidos.find({ $expr: { $gt: ["$total", { $multiply: [500, { $size: "$itens" }] }] } })
```

{{% notice warning "Injeção de operadores" %}}
Se a aplicação montar o filtro direto com o que veio do usuário, um valor como
`{ "$ne": null }` no lugar da senha muda o sentido da consulta. **Valide o tipo** das entradas
e evite `$where`, que executa JavaScript no servidor.
{{% /notice %}}
