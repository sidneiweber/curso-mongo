# Curso MongoDB

Material do curso de MongoDB — dos fundamentos à administração.

🌐 **https://cursomongo.sidneiweber.com.br**

## Estrutura

- `content/fundamentos` — introdução, laboratório, CRUD, consultas e arrays
- `content/desenvolvimento` — modelagem, índices, aggregation, transações, drivers, migração do MySQL, GridFS, Atlas e busca, projeto final
- `content/administracao` — instalação, segurança, backup, monitoramento, replica set, sharding, atualização, diagnóstico, Kubernetes
- `lab` — Docker Compose, base de exemplo, configuração do mgodatagen, script de backup, monitoramento, atualização, busca, Kubernetes e projeto final

## Laboratório

```bash
cd lab
docker compose up -d
docker exec curso-mongo mongosh --quiet loja /lab/seed.js
```

## Rodando o site localmente

Requer [Hugo](https://gohugo.io/) extended (≥ 0.149).

```bash
git clone --recurse-submodules git@github.com:sidneiweber/curso-mongo.git
cd curso-mongo
hugo server
```

Feito com o tema [Relearn](https://github.com/McShelby/hugo-theme-relearn).
