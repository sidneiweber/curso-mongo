+++
title = "Diagnóstico de problemas"
weight = 8
description = "Roteiros para lentidão, atraso de réplica e falta de conexão."
+++

## "O banco está lento"

1. **O que roda agora?** `db.currentOp({ active: true, secs_running: { $gt: 3 } })`
2. **O que costuma ser lento?** Log e [profiler]({{% relref "/administracao/04-monitoramento/02-operacoes" %}}).
3. **Usa índice?** No `explain("executionStats")`, procure `COLLSCAN` e
   `totalDocsExamined` muito maior que `nReturned`.
4. **Recursos:** disco, CPU, memória e *swap* do servidor.

```js
const s = db.serverStatus()
s.connections
s.wiredTiger.cache["bytes currently in the cache"] / s.wiredTiger.cache["maximum bytes configured"]
s.globalLock.currentQueue
```

| Sintoma | Causa provável | O que fazer |
|---|---|---|
| Muitos `COLLSCAN` | falta índice | criar pela regra ESR |
| Ordenação em memória (`SORT`) | índice sem o campo de ordem | ajustar o índice |
| Cache sempre no limite | conjunto de trabalho maior que a RAM | índices menores, mais memória |
| Fila de operações crescendo | disco lento ou escritas concorrendo | ver IOPS e operações longas |
| `$lookup` demorado | sem índice no `foreignField` | indexar ou remodelar |

## "O secundário está atrasado"

```js
rs.printSecondaryReplicationInfo()
rs.printReplicationInfo()     // janela do oplog
```

Verifique rede, disco do secundário, escritas em massa e índices sendo criados. Se o atraso
passar da **janela do oplog**, o membro precisa de uma sincronização inicial completa. Para
aumentar o oplog: `db.adminCommand({ replSetResizeOplog: 1, size: 16000 })` (em MB).

## "A aplicação não conecta"

| Mensagem | Verifique |
|---|---|
| `ECONNREFUSED` | serviço no ar, porta e `bindIp` |
| `Authentication failed` | senha e `authSource` |
| `Server selection timed out` | nomes dos membros resolvem no cliente? `replicaSet` correto? |
| `too many open connections` | a aplicação cria um `MongoClient` por requisição? |

## "O disco encheu"

Não apague arquivos do `dbPath`. Libere espaço fora dele ou amplie o volume. Depois veja o que
cresce (`db.stats()`, `db.colecao.stats()`), crie índices TTL e, se preciso, use `compact`.
