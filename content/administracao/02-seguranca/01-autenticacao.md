+++
title = "Autenticação e usuários"
weight = 1
description = "Criando o administrador e usuários da aplicação."
+++

**Autenticação** verifica *quem é você*; **autorização**, *o que você pode fazer*.

## 1. Crie o administrador

Com o banco acessível apenas localmente:

```js
use admin
db.createUser({
  user: "admin",
  pwd: passwordPrompt(),
  roles: [ "userAdminAnyDatabase", "dbAdminAnyDatabase", "readWriteAnyDatabase", "clusterAdmin" ]
})
```

## 2. Ligue a autorização

Em `/etc/mongod.conf`:

```yaml
security:
  authorization: enabled
```

```bash
sudo systemctl restart mongod
mongosh -u admin -p --authenticationDatabase admin
```

Sem nenhum usuário criado, a **exceção de localhost** permite criar o primeiro mesmo com a
autorização ligada.

## 3. Um usuário por aplicação

```js
use loja
db.createUser({ user: "app",       pwd: passwordPrompt(), roles: [ { role: "readWrite", db: "loja" } ] })
db.createUser({ user: "relatorio", pwd: passwordPrompt(), roles: [ { role: "read",      db: "loja" } ] })
```

O banco onde o usuário é criado é o **banco de autenticação**:

```bash
mongosh "mongodb://app@localhost:27017/loja?authSource=loja"
```

## Gerenciando

```js
use loja
db.getUsers()
db.changeUserPassword("app", passwordPrompt())
db.grantRolesToUser("relatorio", [ { role: "readWrite", db: "rascunho" } ])
db.revokeRolesFromUser("relatorio", [ { role: "readWrite", db: "rascunho" } ])
db.dropUser("relatorio")
```

{{% notice tip %}}
Use `passwordPrompt()` em vez de escrever a senha no comando, para ela não ficar no histórico.
{{% /notice %}}
