const admin = db.getSiblingDB("admin");
admin.createUser({ user: "app", pwd: process.env.APP_SENHA, roles: [{ role: "readWrite", db: "loja" }] });
admin.createUser({ user: "backup", pwd: process.env.BACKUP_SENHA, roles: ["backup"] });

const loja = db.getSiblingDB("loja");
loja.createCollection("produtos", { validator: { $jsonSchema: {
  required: ["nome", "preco", "estoque"],
  properties: { preco: { bsonType: "number", minimum: 0 }, estoque: { bsonType: "number", minimum: 0 } }
} } });
loja.produtos.insertMany([
  { _id: 1, nome: "Teclado mecânico", preco: 350, estoque: 10 },
  { _id: 2, nome: "Mouse sem fio", preco: 120, estoque: 5 }
]);
loja.createCollection("pedidos");
loja.pedidos.createIndex({ cliente: 1, data: -1 });
