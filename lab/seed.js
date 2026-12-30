// Base de exemplo do curso: uma pequena loja.
// Uso: mongosh "mongodb://localhost:27017/loja" lab/seed.js
const loja = db.getSiblingDB("loja");
loja.dropDatabase();

loja.clientes.insertMany([
  { _id: 1, nome: "Ana Souza",    email: "ana@exemplo.com",    cidade: "Curitiba",     uf: "PR", desde: ISODate("2024-02-10") },
  { _id: 2, nome: "Bruno Lima",   email: "bruno@exemplo.com",  cidade: "São Paulo",    uf: "SP", desde: ISODate("2024-07-22") },
  { _id: 3, nome: "Carla Mendes", email: "carla@exemplo.com",  cidade: "Porto Alegre", uf: "RS", desde: ISODate("2025-01-05") },
  { _id: 4, nome: "Diego Alves",  email: "diego@exemplo.com",  cidade: "Curitiba",     uf: "PR", desde: ISODate("2025-09-18") }
]);

loja.produtos.insertMany([
  { _id: 1, nome: "Teclado mecânico",  categoria: "perifericos", preco: 350,  estoque: 12, tags: ["usb", "abnt2"],            specs: { switch: "brown" } },
  { _id: 2, nome: "Mouse sem fio",     categoria: "perifericos", preco: 120,  estoque: 40, tags: ["bluetooth", "sem-fio"],    specs: { dpi: 1600 } },
  { _id: 3, nome: "Monitor 27\"",      categoria: "monitores",   preco: 1600, estoque: 5,  tags: ["hdmi", "ips"],             specs: { polegadas: 27, hz: 75 } },
  { _id: 4, nome: "Monitor 34\"",      categoria: "monitores",   preco: 2900, estoque: 0,  tags: ["hdmi", "ultrawide"],       specs: { polegadas: 34, hz: 144 } },
  { _id: 5, nome: "Notebook 14\"",     categoria: "computadores",preco: 4800, estoque: 7,  tags: ["ssd", "16gb"],             specs: { ram: 16, ssd: 512 } },
  { _id: 6, nome: "Cabo HDMI 2m",      categoria: "acessorios",  preco: 35,   estoque: 200,tags: ["hdmi"] }
]);

loja.pedidos.insertMany([
  { _id: 1001, cliente_id: 1, data: ISODate("2026-10-03"), status: "entregue",
    itens: [ { produto_id: 1, nome: "Teclado mecânico", qtd: 1, preco: 350 },
             { produto_id: 6, nome: "Cabo HDMI 2m",     qtd: 2, preco: 35 } ], total: 420 },
  { _id: 1002, cliente_id: 2, data: ISODate("2026-10-15"), status: "entregue",
    itens: [ { produto_id: 5, nome: "Notebook 14\"",    qtd: 1, preco: 4800 } ], total: 4800 },
  { _id: 1003, cliente_id: 1, data: ISODate("2026-11-02"), status: "enviado",
    itens: [ { produto_id: 3, nome: "Monitor 27\"",     qtd: 2, preco: 1600 } ], total: 3200 },
  { _id: 1004, cliente_id: 3, data: ISODate("2026-11-20"), status: "cancelado",
    itens: [ { produto_id: 2, nome: "Mouse sem fio",    qtd: 1, preco: 120 } ], total: 120 },
  { _id: 1005, cliente_id: 2, data: ISODate("2026-12-08"), status: "pago",
    itens: [ { produto_id: 2, nome: "Mouse sem fio",    qtd: 3, preco: 120 },
             { produto_id: 1, nome: "Teclado mecânico", qtd: 1, preco: 350 } ], total: 710 }
]);

print("Base 'loja' criada:", loja.clientes.countDocuments(), "clientes,",
      loja.produtos.countDocuments(), "produtos,", loja.pedidos.countDocuments(), "pedidos.");
