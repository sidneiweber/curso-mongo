+++
title = "Change streams"
weight = 2
description = "Reagir a mudanças em tempo real."
+++

Um **change stream** entrega as alterações de uma coleção conforme acontecem — bom para
notificações, cache e integração entre sistemas. Também exige replica set.

Em um terminal:

```js
const cs = db.pedidos.watch([ { $match: { operationType: "insert" } } ])
while (!cs.isClosed()) {
  const ev = cs.tryNext()
  if (ev) printjson(ev.fullDocument)
}
```

Em outro, insira um pedido e veja-o aparecer. `Ctrl+C` encerra.

Cada evento traz um `_id` (*resume token*): guardando o último, a aplicação retoma de onde
parou com a opção `resumeAfter`, desde que o evento ainda esteja no oplog.
