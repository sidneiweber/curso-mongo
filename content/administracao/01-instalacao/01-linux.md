+++
title = "Instalação em Linux"
weight = 1
description = "Pacotes oficiais no Ubuntu e Debian."
+++

Use o repositório oficial: o pacote da distribuição, quando existe, costuma estar velho.

{{% notice warning "CPU" %}}
A partir da versão 5.0, o MongoDB exige CPU x86_64 com **AVX**. Confira com
`grep -c avx /proc/cpuinfo`. Em VMs, exponha a CPU do hospedeiro.
{{% /notice %}}

Confira na [documentação](https://www.mongodb.com/docs/manual/administration/install-on-linux/)
quais versões da sua distribuição são suportadas.

```bash
sudo apt update && sudo apt install -y gnupg curl
curl -fsSL https://www.mongodb.org/static/pgp/server-8.0.asc \
  | sudo gpg --dearmor -o /usr/share/keyrings/mongodb-server-8.0.gpg
```

Ubuntu 24.04:

```bash
echo "deb [ signed-by=/usr/share/keyrings/mongodb-server-8.0.gpg ] https://repo.mongodb.org/apt/ubuntu noble/mongodb-org/8.0 multiverse" \
  | sudo tee /etc/apt/sources.list.d/mongodb-org-8.0.list
```

Debian 12:

```bash
echo "deb [ signed-by=/usr/share/keyrings/mongodb-server-8.0.gpg ] http://repo.mongodb.org/apt/debian bookworm/mongodb-org/8.0 main" \
  | sudo tee /etc/apt/sources.list.d/mongodb-org-8.0.list
```

Depois:

```bash
sudo apt update && sudo apt install -y mongodb-org
sudo systemctl enable --now mongod
mongosh --eval 'db.version()'
```

O pacote `mongodb-org` inclui o servidor, o `mongos`, o `mongosh` e as *database tools*.
