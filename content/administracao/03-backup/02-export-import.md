+++
title = "mongoexport e mongoimport"
weight = 2
description = "Trocando dados em JSON e CSV."
+++

Servem para **integrar** com outros sistemas, não para backup: não levam índices e podem
perder tipos.

```bash
mongoexport --db loja --collection clientes --out clientes.json
mongoexport --db loja --collection clientes --type=csv --fields nome,email,uf --out clientes.csv
mongoimport --db copia --collection clientes --file clientes.json
mongoimport --db copia --collection contatos --type=csv --headerline --file clientes.csv
```

Opções úteis: `--query '{"uf":"PR"}'` no export; `--drop` e `--mode=upsert` no import.
