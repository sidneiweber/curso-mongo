+++
title = "O que é o MongoDB"
weight = 1
description = "NoSQL, banco de documentos e quando usar."
+++

O **MongoDB** é um banco de dados **orientado a documentos**. Em vez de linhas espalhadas por
várias tabelas, ele guarda **documentos** — estruturas parecidas com JSON, que podem conter
listas e objetos aninhados.

## Famílias NoSQL

"NoSQL" reúne bancos que não seguem o modelo relacional:

| Família | Exemplos | Bom para |
|---|---|---|
| Documentos | **MongoDB**, CouchDB | Dados de aplicações, catálogos, perfis |
| Chave-valor | Redis, DynamoDB | Cache, sessões, contadores |
| Colunar | Cassandra, ScyllaDB | Volume massivo de escrita |
| Grafos | Neo4j | Relacionamentos complexos |

## Relacional x documentos

Em um banco relacional, um pedido com dois itens ocupa as tabelas `pedidos`, `itens` e
`produtos`, unidas com `JOIN`. No MongoDB, o pedido é **um documento só**:

```json
{
  "_id": 1001,
  "cliente_id": 1,
  "status": "entregue",
  "itens": [
    { "produto_id": 1, "nome": "Teclado mecânico", "qtd": 1, "preco": 350 },
    { "produto_id": 6, "nome": "Cabo HDMI 2m",     "qtd": 2, "preco": 35 }
  ],
  "total": 420
}
```

## Quando usar

Costuma ir bem quando:

- os dados são lidos e gravados **em conjunto** (um pedido com seus itens);
- a estrutura **varia** entre registros (um monitor e um teclado têm atributos diferentes);
- é preciso **alta disponibilidade** e, no futuro, distribuir dados entre servidores.

Pense duas vezes quando quase toda consulta cruza muitas entidades de formas imprevisíveis,
ou quando a equipe e as ferramentas já giram em torno de SQL e não há problema a resolver.

{{% notice note "Sem esquema não significa sem modelagem" %}}
O MongoDB não exige que você declare colunas antes de gravar, mas a aplicação continua
esperando um formato. Modelar bem é o assunto da trilha de
[desenvolvimento]({{% relref "/desenvolvimento/01-modelagem" %}}), e é possível
[validar o esquema]({{% relref "/desenvolvimento/01-modelagem/03-validacao" %}}) no próprio banco.
{{% /notice %}}
