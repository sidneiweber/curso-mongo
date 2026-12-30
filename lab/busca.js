// Atlas Search e Vector Search. Uso: docker compose -f compose-busca.yaml exec atlas mongosh loja /lab/busca.js
const loja = db.getSiblingDB("loja");

// Vetores minúsculos e feitos à mão, só para entender o mecanismo.
// As três posições significam: [digitação, imagem, energia/cabos].
loja.itens.drop();
loja.itens.insertMany([
  { _id: 1, nome: "Teclado mecânico",   descricao: "teclado para digitar o dia todo", vetor: [0.9, 0.1, 0.1] },
  { _id: 2, nome: "Mouse sem fio",      descricao: "mouse leve com bluetooth",        vetor: [0.8, 0.1, 0.2] },
  { _id: 3, nome: "Monitor 27 polegadas", descricao: "tela com cores fiéis",          vetor: [0.1, 0.9, 0.1] },
  { _id: 4, nome: "Cabo HDMI",          descricao: "cabo para ligar a tela",          vetor: [0.1, 0.4, 0.9] }
]);

loja.itens.createSearchIndex("texto", { mappings: { dynamic: false, fields: {
  nome:      { type: "string", analyzer: "lucene.portuguese" },
  descricao: { type: "string", analyzer: "lucene.portuguese" }
} } });

loja.itens.createSearchIndex("vetores", "vectorSearch", { fields: [
  { type: "vector", path: "vetor", numDimensions: 3, similarity: "cosine" }
] });

// Os índices são criados em segundo plano.
while (loja.itens.getSearchIndexes().filter(i => i.queryable).length < 2) sleep(1000);
sleep(2000);

print("--- texto, tolerando erro de digitação");
printjson(loja.itens.aggregate([
  { $search: { index: "texto", text: { query: "tecaldo", path: ["nome", "descricao"], fuzzy: { maxEdits: 2 } } } },
  { $project: { nome: 1, score: { $meta: "searchScore" } } }
]).toArray());

print("--- vizinhos mais próximos de 'algo para ver imagens'");
printjson(loja.itens.aggregate([
  { $vectorSearch: { index: "vetores", path: "vetor", queryVector: [0.0, 1.0, 0.2], numCandidates: 10, limit: 2 } },
  { $project: { nome: 1, score: { $meta: "vectorSearchScore" } } }
]).toArray());
