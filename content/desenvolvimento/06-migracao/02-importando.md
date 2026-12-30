+++
title = "Exportando e importando"
weight = 2
description = "Do MySQL para o MongoDB com mongoimport."
+++

## Tabelas de origem

```sql
CREATE DATABASE antiga;
USE antiga;
CREATE TABLE pedidos (id INT PRIMARY KEY, cliente_id INT, data DATETIME, total DECIMAL(10,2));
CREATE TABLE itens_pedido (pedido_id INT, produto VARCHAR(80), qtd INT, preco DECIMAL(10,2));
INSERT INTO pedidos VALUES (1,1,'2026-01-10 10:00:00',420.00), (2,2,'2026-02-03 15:30:00',120.00);
INSERT INTO itens_pedido VALUES (1,'Teclado',1,350.00), (1,'Cabo',2,35.00), (2,'Mouse',1,120.00);
```

## Exportando já no formato final

O próprio MySQL (8.0+) monta um documento JSON por linha. Os objetos `$date` e
`$numberDecimal` são **Extended JSON**, que preserva os tipos na importação.

`exportar.sql`:

{{< highlight sql >}}
SELECT JSON_OBJECT(
  '_id',        p.id,
  'cliente_id', p.cliente_id,
  'data',       JSON_OBJECT('$date', DATE_FORMAT(p.data, '%Y-%m-%dT%H:%i:%sZ')),
  'total',      JSON_OBJECT('$numberDecimal', CAST(p.total AS CHAR)),
  'itens',      JSON_ARRAYAGG(JSON_OBJECT(
                  'produto', i.produto,
                  'qtd',     i.qtd,
                  'preco',   JSON_OBJECT('$numberDecimal', CAST(i.preco AS CHAR))))
)
FROM pedidos p
JOIN itens_pedido i ON i.pedido_id = p.id
GROUP BY p.id;
{{< /highlight >}}

```bash
mysql --batch --raw --skip-column-names antiga < exportar.sql > pedidos.json
```

O exemplo trata as datas como UTC. Se o MySQL grava no horário local, converta antes com
`CONVERT_TZ`.

## Importando

```bash
mongoimport --uri "mongodb://localhost:27017/migracao?directConnection=true" \
  --collection pedidos --file pedidos.json --drop
```

## Conferindo

```js
db.getSiblingDB("migracao").pedidos.aggregate([
  { $group: { _id: null, pedidos: { $sum: 1 }, total: { $sum: "$total" } } }
])
```

Compare com `SELECT COUNT(*), SUM(total) FROM pedidos` no MySQL.

## Alternativas

- **CSV:** `mongoimport --type csv --headerline`; simples, mas não cria documentos aninhados.
- **[Relational Migrator](https://www.mongodb.com/products/tools/relational-migrator):**
  ferramenta oficial que mapeia o esquema e migra, inclusive continuamente.
- **Script próprio:** quando há muita limpeza de dados a fazer.
