+++
title = "Papéis (roles)"
weight = 2
description = "Papéis prontos e personalizados."
+++

## Papéis embutidos

| Papel | Permite |
|---|---|
| `read` / `readWrite` | ler / ler e gravar em um banco |
| `dbAdmin` | índices, estatísticas, coleções |
| `userAdmin` | gerenciar usuários do banco |
| `dbOwner` | os três anteriores |
| `...AnyDatabase` | as versões para todos os bancos |
| `clusterMonitor` | somente leitura de métricas |
| `clusterAdmin` | administrar o cluster |
| `backup` / `restore` | fazer backup / restaurar |
| `root` | tudo |

{{% notice warning %}}
Aplicações não precisam de `root`. Quem tem `userAdminAnyDatabase` pode dar a si mesmo
qualquer permissão: trate como superusuário.
{{% /notice %}}

## Papel personalizado

Um privilégio é um **recurso** somado a **ações**. Exemplo: alguém que só consulta pedidos e
altera o status, sem inserir nem apagar:

```js
use loja
db.createRole({
  role: "expedicao",
  privileges: [
    { resource: { db: "loja", collection: "pedidos" }, actions: [ "find", "update" ] }
  ],
  roles: []
})
db.createUser({ user: "expedicao", pwd: passwordPrompt(), roles: [ "expedicao" ] })
```

A ação `update` permite alterar qualquer campo. Para restringir por campo, faça isso na
aplicação.
