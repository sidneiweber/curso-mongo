+++
title = "Python"
weight = 2
description = "PyMongo na prática."
+++

```bash
python3 -m venv .venv && . .venv/bin/activate
pip install pymongo
```

`app.py`:

```python
import os
from pymongo import MongoClient, DESCENDING

uri = os.getenv("MONGODB_URI", "mongodb://localhost:27017/?directConnection=true")

with MongoClient(uri) as client:
    db = client.loja

    for p in db.produtos.find({"categoria": "monitores"}).sort("preco", DESCENDING):
        print(p["nome"], p["preco"])

    pipeline = [
        {"$group": {"_id": "$status", "qtd": {"$sum": 1}}},
        {"$sort": {"qtd": -1}},
    ]
    print(list(db.pedidos.aggregate(pipeline)))
```

```bash
python app.py
```

No Python, os operadores são chaves de dicionário — sempre entre aspas. Para código
assíncrono, use o `AsyncMongoClient` do próprio PyMongo.
