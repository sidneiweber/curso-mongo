+++
title = "Operações lentas"
weight = 2
description = "currentOp, killOp e profiler."
+++

## O que está rodando agora

```js
db.currentOp({ active: true, secs_running: { $gt: 5 } })
db.killOp(12345)     // usando o opid mostrado acima
```

## Profiler

Registra operações lentas na coleção `system.profile`:

```js
db.setProfilingLevel(1, { slowms: 100 })      // 0 = desligado, 1 = lentas, 2 = todas
db.system.profile.find().sort({ ts: -1 }).limit(5)
db.setProfilingLevel(0)
```

O nível 2 pesa: use só por pouco tempo. As operações acima de `slowms` também vão para o log.

## Limite de tempo

```js
db.pedidos.find().maxTimeMS(2000)
```

## Espaço em disco

Apagar documentos libera espaço para o próprio MongoDB reutilizar, mas os arquivos nem sempre
diminuem. Para devolver ao sistema:

```js
db.runCommand({ compact: "pedidos", force: true })   // force: necessário no primário
```

A compactação pesa no servidor: em replica set, execute um membro por vez, começando pelos
secundários (neles o `force` é dispensável), e evite o primário em produção. O antigo
`repairDatabase` foi removido na 4.2.
