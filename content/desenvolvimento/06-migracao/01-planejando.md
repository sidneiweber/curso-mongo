+++
title = "Planejando"
weight = 1
description = "Como transformar tabelas em coleções."
+++

{{% notice warning "Não faça uma coleção por tabela" %}}
Copiar o modelo relacional leva a `$lookup` em toda consulta: o pior dos dois mundos.
{{% /notice %}}

1. Liste as **telas e consultas** mais importantes da aplicação.
2. Decida o que [embutir ou referenciar]({{% relref "/desenvolvimento/01-modelagem/01-embutir-ou-referenciar" %}}).
3. Converta os tipos.
4. Planeje os índices.
5. Migre uma cópia, **confira os números** e só então mude a aplicação.

## Exemplo

| Tabelas MySQL | No MongoDB |
|---|---|
| `clientes`, `enderecos` | `clientes`, com `enderecos` embutidos |
| `pedidos`, `itens_pedido` | `pedidos`, com `itens` embutidos |
| `produtos`, `categorias` | `produtos`, com `categoria` como texto |

## Tipos

| MySQL | BSON |
|---|---|
| `INT` / `BIGINT` | int32 / int64 |
| `DECIMAL` | `Decimal128` |
| `VARCHAR`, `TEXT` | string |
| `DATETIME`, `TIMESTAMP` | date (em **UTC**) |
| `TINYINT(1)` | boolean |
| `JSON` | documento ou array |
| `BLOB` grande | GridFS ou armazenamento de objetos |

A chave primária `AUTO_INCREMENT` pode virar o próprio `_id`, preservando as referências.
