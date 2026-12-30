+++
title = "Documentos, coleções e BSON"
weight = 2
description = "Vocabulário, tipos de dados e o campo _id."
+++

## Vocabulário

| SQL | MongoDB |
|---|---|
| Banco de dados | Banco de dados (*database*) |
| Tabela | Coleção (*collection*) |
| Linha | Documento (*document*) |
| Coluna | Campo (*field*) |
| Chave primária | `_id` |
| `JOIN` | Documento embutido ou `$lookup` |
| Índice | Índice |

## BSON

Você escreve algo parecido com JSON, mas o MongoDB armazena **BSON** (*Binary JSON*), que tem
mais tipos:

| Tipo | Exemplo no `mongosh` |
|---|---|
| String | `"Ana"` |
| Inteiro de 32/64 bits | `Int32(10)`, `Long("9000000000")` |
| Ponto flutuante | `3.5` |
| Decimal exato (dinheiro) | `Decimal128("19.90")` |
| Booleano | `true` |
| Data | `ISODate("2026-10-03T14:00:00Z")` |
| Array | `[ "usb", "abnt2" ]` |
| Documento embutido | `{ ram: 16 }` |
| ObjectId | `ObjectId()` |
| Nulo | `null` |

{{% notice warning "Dinheiro e datas" %}}
Para valores monetários em produção, use `Decimal128` (ou inteiros em centavos): `double`
acumula erros de arredondamento. A base do curso usa números simples para facilitar a leitura.
Datas devem ser gravadas como **data**, nunca como texto — senão não dá para comparar e
agrupar corretamente.
{{% /notice %}}

## O campo `_id`

Todo documento tem um `_id` **único** na coleção, indexado automaticamente. Se você não
informar, o MongoDB gera um **ObjectId**, que inclui o momento da criação:

```js
const id = ObjectId()
id.getTimestamp()
```

## Limites

- Um documento pode ter no máximo **16 MB**.
- O aninhamento pode ter até 100 níveis.
