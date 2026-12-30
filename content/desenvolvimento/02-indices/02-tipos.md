+++
title = "Tipos de índice"
weight = 2
description = "Único, parcial, TTL, texto e geoespacial."
+++

## Único

```js
db.clientes.createIndex({ email: 1 }, { unique: true })
```

## Parcial

Indexa só os documentos que interessam — menor e mais barato:

```js
db.pedidos.createIndex({ data: 1 }, { partialFilterExpression: { status: "pago" } })
```

## Multikey

Indexar um campo array cria uma entrada por elemento, automaticamente:

```js
db.produtos.createIndex({ tags: 1 })
```

## TTL: expiração automática

```js
db.sessoes.createIndex({ criado_em: 1 }, { expireAfterSeconds: 3600 })
db.sessoes.insertOne({ usuario: 1, criado_em: new Date() })
```

O campo precisa ser uma **data**. A limpeza roda periodicamente (cerca de 60 s).

## Texto

```js
db.produtos.createIndex({ nome: "text", categoria: "text" }, { default_language: "portuguese" })
db.produtos.find(
  { $text: { $search: "monitor" } },
  { nome: 1, score: { $meta: "textScore" } }
).sort({ score: { $meta: "textScore" } })
```

Só há um índice de texto por coleção. Para busca mais rica, veja o Atlas Search.

## Geoespacial

Coordenadas em GeoJSON são sempre **[longitude, latitude]**:

```js
db.lojas.insertMany([
  { nome: "Centro",  local: { type: "Point", coordinates: [-49.2733, -25.4284] } },
  { nome: "Batel",   local: { type: "Point", coordinates: [-49.2890, -25.4420] } },
  { nome: "Paulista",local: { type: "Point", coordinates: [-46.6558, -23.5614] } }
])
db.lojas.createIndex({ local: "2dsphere" })

// até 5 km, da mais próxima para a mais distante
db.lojas.find({ local: { $near: {
  $geometry: { type: "Point", coordinates: [-49.27, -25.43] },
  $maxDistance: 5000
} } })
```

## Ordenação sem diferenciar maiúsculas

```js
db.clientes.createIndex({ nome: 1 }, { collation: { locale: "pt", strength: 1 } })
db.clientes.find({ nome: "ana souza" }).collation({ locale: "pt", strength: 1 })
```
