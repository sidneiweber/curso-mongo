+++
title = "Atlas Search e Vector Search"
weight = 2
description = "Busca textual com tolerância a erros e busca semântica."
+++

O `$search` (texto) e o `$vectorSearch` (vetores) usam índices mantidos pelo processo
`mongot`. Para estudar sem conta na nuvem, use a imagem **Atlas Local**:

```bash
cd lab
docker compose -f compose-busca.yaml up -d
docker compose -f compose-busca.yaml exec atlas mongosh loja /lab/busca.js
```

## Busca textual

```javascript
db.itens.createSearchIndex("texto", { mappings: { dynamic: false, fields: {
  nome: { type: "string", analyzer: "lucene.portuguese" }
} } })

db.itens.aggregate([
  { $search: { index: "texto", text: { query: "tecaldo", path: "nome", fuzzy: { maxEdits: 2 } } } },
  { $project: { nome: 1, score: { $meta: "searchScore" } } }
])
```

Mesmo digitando errado, o teclado é encontrado — algo que o índice `text` comum não faz.

## Busca por vetores

Um **embedding** é uma lista de números que representa o significado de um texto ou imagem.
Itens parecidos ficam próximos. É a base da busca semântica e do RAG em aplicações de IA.

```javascript
db.itens.createSearchIndex("vetores", "vectorSearch", { fields: [
  { type: "vector", path: "vetor", numDimensions: 3, similarity: "cosine" }
] })

db.itens.aggregate([
  { $vectorSearch: { index: "vetores", path: "vetor", queryVector: [0.0, 1.0, 0.2],
                     numCandidates: 10, limit: 2 } },
  { $project: { nome: 1, score: { $meta: "vectorSearchScore" } } }
])
```

O laboratório usa vetores de 3 posições feitos à mão. Na prática eles são gerados por um
**modelo de embeddings**, têm centenas ou milhares de posições, e `numDimensions` precisa ser
igual ao tamanho que o modelo produz. A consulta usa o **mesmo modelo** dos documentos.
