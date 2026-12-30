+++
title = "Gerando dados de teste"
weight = 7
description = "Massa de dados com mgodatagen."
+++

Índices e agregações só mostram a diferença com **volume**. O
[mgodatagen](https://github.com/feliixx/mgodatagen) gera milhões de documentos a partir de um
arquivo JSON.

## Instalação

Baixe o binário na [página de releases](https://github.com/feliixx/mgodatagen/releases) ou,
com Go instalado:

```bash
go install github.com/feliixx/mgodatagen@latest
```

## Configuração

O arquivo `lab/mgodatagen.json` cria 500 mil vendas:

{{< highlight json >}}
[
  {
    "database": "carga",
    "collection": "vendas",
    "count": 500000,
    "content": {
      "cliente":   { "type": "int", "min": 1, "max": 20000 },
      "uf":        { "type": "enum", "values": ["PR", "SC", "RS", "SP", "RJ", "MG"] },
      "status":    { "type": "enum", "values": ["pago", "enviado", "entregue", "cancelado"] },
      "valor":     { "type": "double", "min": 10, "max": 5000 },
      "data":      { "type": "date", "startDate": "2024-01-01T00:00:00Z", "endDate": "2026-12-01T00:00:00Z" },
      "nome":      { "type": "faker", "method": "Name" }
    }
  }
]
{{< /highlight >}}

```bash
mgodatagen -f mgodatagen.json --uri "mongodb://localhost:27017/?directConnection=true"
```

## Exercício

```js
const carga = db.getSiblingDB("carga")
carga.vendas.find({ cliente: 42 }).sort({ data: -1 }).explain("executionStats").executionStats
```

1. Anote o tempo e o `totalDocsExamined`.
2. Crie o índice certo (lembre da regra ESR).
3. Compare.

```js
db.getSiblingDB("carga").vendas.createIndex({ cliente: 1, data: -1 })
```
