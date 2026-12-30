import { createServer } from "node:http";
import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGODB_URI);
await client.connect();
const db = client.db("loja");

class Erro extends Error {
  constructor(status, mensagem) { super(mensagem); this.status = status; }
}

async function lerJson(req) {
  let corpo = "";
  for await (const parte of req) {
    corpo += parte;
    if (corpo.length > 10_000) throw new Erro(413, "corpo grande demais");
  }
  try { return JSON.parse(corpo); } catch { throw new Erro(400, "JSON inválido"); }
}

async function criarPedido({ cliente, produto, qtd } = {}) {
  // validar o tipo evita injeção de operadores ({ "$ne": null })
  if (typeof cliente !== "string" || !Number.isInteger(produto) || !Number.isInteger(qtd) || qtd < 1) {
    throw new Erro(400, "informe cliente (texto), produto e qtd (inteiros positivos)");
  }
  return client.withSession((sessao) => sessao.withTransaction(async () => {
    const p = await db.collection("produtos").findOneAndUpdate(
      { _id: produto, estoque: { $gte: qtd } },
      { $inc: { estoque: -qtd } },
      { session: sessao }
    );
    if (!p) throw new Erro(409, "produto inexistente ou sem estoque");
    const pedido = {
      cliente, data: new Date(),
      itens: [{ produto_id: p._id, nome: p.nome, qtd, preco: p.preco }],
      total: p.preco * qtd
    };
    await db.collection("pedidos").insertOne(pedido, { session: sessao });
    return pedido;
  }));
}

const rotas = {
  "GET /produtos": async () => [200, await db.collection("produtos").find().toArray()],
  "POST /pedidos": async (req) => [201, await criarPedido(await lerJson(req))],
  "GET /relatorio": async () => [200, await db.collection("pedidos").aggregate([
    { $group: { _id: "$cliente", pedidos: { $sum: 1 }, total: { $sum: "$total" } } },
    { $sort: { total: -1 } }
  ]).toArray()]
};

createServer(async (req, res) => {
  let status, corpo;
  try {
    const rota = rotas[`${req.method} ${req.url}`];
    if (!rota) throw new Erro(404, "rota não encontrada");
    [status, corpo] = await rota(req);
  } catch (e) {
    if (!e.status) console.error(e);
    [status, corpo] = [e.status ?? 500, { erro: e.status ? e.message : "erro interno" }];
  }
  res.writeHead(status, { "content-type": "application/json" }).end(JSON.stringify(corpo));
}).listen(8080, () => console.log("API em http://localhost:8080"));
