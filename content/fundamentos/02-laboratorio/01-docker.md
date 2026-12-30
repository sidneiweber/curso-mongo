+++
title = "Subindo o MongoDB com Docker"
weight = 1
description = "Ambiente do curso e carga da base de exemplo."
+++

O jeito mais rápido de ter um MongoDB para estudar é com Docker. Os arquivos usados no curso
ficam na pasta [`lab/`](https://github.com/sidneiweber/curso-mongo/tree/main/lab) do repositório.

```bash
git clone https://github.com/sidneiweber/curso-mongo.git
cd curso-mongo/lab
docker compose up -d
```

O `compose.yaml`:

{{< highlight yaml >}}
services:
  mongo:
    image: mongo:8
    container_name: curso-mongo
    command: ["--replSet", "rs0", "--bind_ip_all"]
    ports:
      - "127.0.0.1:27017:27017"
    volumes:
      - dados:/data/db
      - ./:/lab:ro
    healthcheck:
      test: >
        mongosh --quiet --eval
        'try { rs.status().ok } catch (e) { rs.initiate({_id: "rs0", members: [{_id: 0, host: "localhost:27017"}]}).ok }'
      interval: 5s
      timeout: 10s
      retries: 10

volumes:
  dados:
{{< /highlight >}}

Ele sobe um **replica set de um membro só**, necessário para os capítulos de
[transações]({{% relref "/desenvolvimento/04-transacoes" %}}). O *healthcheck* inicializa o
replica set na primeira vez.

{{% notice warning %}}
Este ambiente **não tem senha**. Por isso a porta é publicada apenas em `127.0.0.1`. Nunca
exponha um MongoDB sem [autenticação]({{% relref "/administracao/02-seguranca" %}}) na rede.
{{% /notice %}}

## Carregando a base `loja`

```bash
docker exec curso-mongo mongosh --quiet loja /lab/seed.js
```

Ela tem três coleções: `clientes`, `produtos` e `pedidos`. Para **recomeçar do zero** a
qualquer momento, rode o mesmo comando.

## Comandos úteis

```bash
docker exec -it curso-mongo mongosh loja   # abre o shell
docker compose logs -f mongo               # acompanha o log
docker compose stop                        # para
docker compose down -v                     # apaga tudo, inclusive os dados
```

Prefere instalar direto no sistema? Veja
[instalação em Linux]({{% relref "/administracao/01-instalacao/01-linux" %}}).
