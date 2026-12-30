+++
title = "Validação de esquema"
weight = 3
description = "Regras no banco com JSON Schema."
+++

O banco pode recusar documentos fora do formato:

```js
db.createCollection("fornecedores", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: ["nome", "cnpj"],
      properties: {
        nome:   { bsonType: "string", minLength: 3 },
        cnpj:   { bsonType: "string", pattern: "^[0-9]{14}$" },
        status: { enum: ["ativo", "inativo"] }
      }
    }
  }
})

db.fornecedores.insertOne({ nome: "Distribuidora X", cnpj: "12345678000190", status: "ativo" })

try {
  db.fornecedores.insertOne({ nome: "Y" })
} catch (e) {
  print(e.message)   // Document failed validation
}
```

## Em uma coleção existente

```js
db.runCommand({
  collMod: "produtos",
  validator: { $jsonSchema: { required: ["nome", "preco"], properties: { preco: { bsonType: "number", minimum: 0 } } } },
  validationLevel: "moderate",   // não cobra de documentos antigos já inválidos
  validationAction: "error"      // "warn" só registra no log
})
```

Comece com `warn` em produção, observe o log e depois mude para `error`.
