+++
title = "mongosh e Compass"
weight = 2
description = "O shell, seus atalhos e a interface gráfica."
+++

O **mongosh** é o shell oficial — um ambiente JavaScript conectado ao banco. Ele substituiu o
antigo comando `mongo`.

## Conectando

```bash
mongosh                                          # localhost:27017
mongosh "mongodb://localhost:27017/loja"         # com string de conexão
mongosh "mongodb://app@db01:27017/loja?authSource=admin"   # pede a senha
```

## Navegando

```text
show dbs              # lista os bancos
use loja              # troca de banco
show collections      # lista as coleções
db                    # banco atual
help                  # ajuda
exit                  # sai
```

Bancos e coleções são **criados na primeira gravação**: não existe `CREATE TABLE` obrigatório.

## É JavaScript

```js
const c = db.clientes.findOne({ email: "ana@exemplo.com" })
c.nome
db.pedidos.find({ cliente_id: c._id }).toArray().length
db.produtos.find().forEach(p => print(`${p.nome}: R$ ${p.preco}`))
```

Para rodar um script: `mongosh loja script.js`. Para um comando só:

```bash
mongosh loja --quiet --eval 'db.produtos.countDocuments()'
```

Consultas com muitos resultados são paginadas: digite `it` para ver os próximos.

## Compass

O [MongoDB Compass](https://www.mongodb.com/products/tools/compass) é a interface gráfica
oficial (substitui na prática o antigo Robomongo, hoje Robo 3T, descontinuado). Ele permite
navegar pelos documentos, analisar o esquema, ver planos de execução e montar agregações
estágio por estágio. Conecte com `mongodb://localhost:27017/?directConnection=true`.
