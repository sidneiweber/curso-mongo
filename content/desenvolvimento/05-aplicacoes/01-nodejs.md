+++
title = "Node.js"
weight = 1
description = "Driver oficial e Mongoose."
+++

```bash
mkdir app-node && cd app-node
npm init -y && npm install mongodb
```

`app.mjs`:

```javascript
import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI ?? "mongodb://localhost:27017/?directConnection=true";
const client = new MongoClient(uri);

try {
  const db = client.db("loja");

  const baratos = await db.collection("produtos")
    .find({ preco: { $lt: 500 } }, { projection: { _id: 0, nome: 1, preco: 1 } })
    .sort({ preco: 1 })
    .toArray();
  console.table(baratos);

  const { insertedId } = await db.collection("clientes")
    .insertOne({ nome: "Fábio", email: `fabio${Date.now()}@exemplo.com`, desde: new Date() });
  console.log("inserido:", insertedId);
} finally {
  await client.close();
}
```

```bash
node app.mjs
```

## Boas práticas

- Crie **um** `MongoClient` por aplicação e reutilize: ele já mantém um *pool* de conexões.
- Guarde a URI (com senha) em variável de ambiente ou cofre, nunca no código.
- Valide o tipo do que vem do usuário antes de montar filtros.

## Mongoose

O [Mongoose](https://mongoosejs.com/) adiciona esquemas, validação e *middlewares*:

```javascript
import mongoose from "mongoose";

const Produto = mongoose.model("Produto", new mongoose.Schema(
  { _id: Number, nome: { type: String, required: true }, preco: { type: Number, min: 0 } },
  { collection: "produtos" }
));

await mongoose.connect("mongodb://localhost:27017/loja?directConnection=true");
console.log(await Produto.find({ preco: { $gt: 1000 } }).lean());
await mongoose.disconnect();
```
