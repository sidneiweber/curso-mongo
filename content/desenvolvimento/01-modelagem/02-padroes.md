+++
title = "Padrões de modelagem"
weight = 2
description = "Soluções para problemas recorrentes."
+++

## Referência estendida

Guarde junto da referência os poucos campos que a tela sempre mostra:

```javascript
{ _id: 1001, cliente: { _id: 1, nome: "Ana Souza" }, total: 420 }
```

## Subconjunto

Embuta só os dados mais usados (as 10 avaliações mais recentes) e deixe o histórico completo
em outra coleção.

## Valor calculado

Em vez de somar a cada leitura, mantenha o resultado atualizado na escrita:

```js
db.produtos.updateOne({ _id: 1 }, { $inc: { vendidos: 1, faturado: 350 } })
```

## Balde (*bucket*)

Agrupe muitas medições pequenas em um documento por período. Para séries temporais, o MongoDB
já faz isso sozinho com **time series collections**:

```js
db.createCollection("temperaturas", {
  timeseries: { timeField: "quando", metaField: "sensor", granularity: "minutes" },
  expireAfterSeconds: 60 * 60 * 24 * 90
})
db.temperaturas.insertOne({ quando: new Date(), sensor: "sala", valor: 22.5 })
```

## Atributos

Quando cada item tem características diferentes e você precisa buscar por qualquer uma,
transforme-as em um array de pares e crie um único índice:

```js
db.itens.insertOne({ nome: "Monitor", atributos: [ { k: "polegadas", v: 27 }, { k: "painel", v: "IPS" } ] })
db.itens.createIndex({ "atributos.k": 1, "atributos.v": 1 })
db.itens.find({ atributos: { $elemMatch: { k: "painel", v: "IPS" } } })
```

## Capped collection

Coleção de **tamanho fixo**, que descarta os documentos mais antigos. Para expirar por tempo,
prefira o índice TTL.

```js
db.createCollection("ultimos_eventos", { capped: true, size: 1048576, max: 1000 })
```
