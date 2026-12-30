+++
title = "Criptografia e LGPD"
weight = 4
description = "Protegendo dados pessoais."
+++

## Camadas de criptografia

| Camada | Protege contra | Disponível em |
|---|---|---|
| Em trânsito (TLS) | interceptação na rede | todas as edições |
| Em repouso (disco) | roubo de disco ou backup | Enterprise/Atlas; na Community, use LUKS ou o volume criptografado da nuvem |
| Por campo, no cliente | quem tem acesso ao banco | ver abaixo |

Na criptografia **por campo**, a aplicação cifra antes de enviar: o banco só vê bytes. O modo
**explícito** (você chama a função de cifrar) funciona na Community; os modos automáticos
(*CSFLE* e *Queryable Encryption* automáticos) exigem Enterprise ou Atlas.

## Exemplo explícito em Python

```bash
pip install "pymongo[encryption]"
```

```python
import os
from bson.binary import STANDARD
from bson.codec_options import CodecOptions
from pymongo import MongoClient
from pymongo.encryption import Algorithm, ClientEncryption

client = MongoClient("mongodb://localhost:27017/?directConnection=true")
chave_mestra = os.urandom(96)   # em produção: KMS ou cofre, nunca gerada a cada execução
cofre = ClientEncryption({"local": {"key": chave_mestra}}, "cripto.chaves",
                         client, CodecOptions(uuid_representation=STANDARD))
chave = cofre.create_data_key("local")

cpf = cofre.encrypt("123.456.789-00",
                    Algorithm.AEAD_AES_256_CBC_HMAC_SHA_512_Deterministic, key_id=chave)
client.loja.seguros.insert_one({"nome": "Ana", "cpf": cpf})

doc = client.loja.seguros.find_one({"cpf": cpf})   # determinístico permite igualdade
print(doc["cpf"].subtype, cofre.decrypt(doc["cpf"]))
```

Perdeu a chave mestra, perdeu os dados. O algoritmo determinístico permite buscar por
igualdade, mas revela valores repetidos; o `Random` é mais forte e não permite busca.

## LGPD na prática

Recursos técnicos ajudam, mas não garantem conformidade sozinhos:

- **minimização:** grave só o necessário;
- **retenção:** apague o que venceu (índice TTL);
- **acesso mínimo:** papéis por função; use views para esconder campos;
- **direitos do titular:** saiba localizar, exportar e apagar os dados de uma pessoa,
  inclusive o que está em backups;
- **rastreabilidade:** a auditoria nativa é do Enterprise e do Atlas.

```js
db.createView("clientes_sem_email", "clientes", [ { $unset: "email" } ])
```
