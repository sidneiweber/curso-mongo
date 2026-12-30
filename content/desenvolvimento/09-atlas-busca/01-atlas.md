+++
title = "MongoDB Atlas"
weight = 1
description = "O banco como serviço."
+++

O [Atlas](https://www.mongodb.com/atlas) é o MongoDB gerenciado: replica set, backup,
monitoramento e atualizações por conta do provedor.

## Criando um cluster gratuito

1. Crie uma conta e um projeto.
2. Crie um cluster no plano **gratuito** e escolha a região mais próxima.
3. Em **Database Access**, crie um usuário com senha forte.
4. Em **Network Access**, libere **o seu IP** (evite `0.0.0.0/0`).
5. Em **Connect**, copie a string de conexão.

```bash
mongosh "mongodb+srv://SEU-CLUSTER.mongodb.net/loja" --username SEU_USUARIO
mongorestore --uri "mongodb+srv://SEU_USUARIO@SEU-CLUSTER.mongodb.net" --archive=loja.gz --gzip
```

O plano gratuito tem limites de armazenamento e de recursos: serve para estudar, não para
produção. Confira os valores atuais na página de preços.

## Atlas ou servidor próprio?

| | Atlas | Próprio |
|---|---|---|
| Operação | pouca | sua: atualização, backup, monitoramento |
| Custo | por uso | infraestrutura e tempo da equipe |
| Controle | limitado | total |
