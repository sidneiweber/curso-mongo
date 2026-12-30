+++
title = "Arquivos com GridFS"
weight = 8
description = "Guardando arquivos maiores que 16 MB."
+++

Um documento tem no máximo 16 MB. O **GridFS** contorna isso dividindo o arquivo em pedaços:
os metadados ficam em `fs.files` e o conteúdo em `fs.chunks`.

## Linha de comando

```bash
echo "relatorio de vendas" > relatorio.txt
mongofiles --db arquivos put relatorio.txt
mongofiles --db arquivos list
mongofiles --db arquivos get relatorio.txt --local copia.txt
mongofiles --db arquivos delete relatorio.txt
```

## Node.js

```javascript
import { MongoClient, GridFSBucket } from "mongodb";
import { createReadStream, createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";

const client = new MongoClient("mongodb://localhost:27017/?directConnection=true");
const bucket = new GridFSBucket(client.db("arquivos"));

await pipeline(createReadStream("relatorio.txt"), bucket.openUploadStream("relatorio.txt"));
await pipeline(bucket.openDownloadStreamByName("relatorio.txt"), createWriteStream("copia.txt"));
await client.close();
```

## Quando usar

Vale a pena quando os arquivos precisam do mesmo backup e replicação do banco. Para muitas
imagens ou vídeos públicos, um armazenamento de objetos (S3 e similares) costuma ser melhor e
mais barato: guarde no MongoDB só o endereço e os metadados.
