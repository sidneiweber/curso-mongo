+++
title = "Rede e criptografia"
weight = 3
description = "bindIp, firewall e TLS."
+++

## Só escute onde precisa

```yaml
net:
  bindIp: 127.0.0.1,10.0.0.10
```

Evite `0.0.0.0` sem firewall.

## Firewall

```bash
sudo ufw allow from 10.0.0.0/24 to any port 27017 proto tcp
```

{{% notice warning "Docker" %}}
Portas publicadas pelo Docker **ignoram o ufw**. Publique em um IP específico
(`127.0.0.1:27017:27017`) ou não publique.
{{% /notice %}}

## TLS

```yaml
net:
  tls:
    mode: requireTLS
    certificateKeyFile: /etc/ssl/mongodb/servidor.pem   # certificado + chave
    CAFile: /etc/ssl/mongodb/ca.pem
    allowConnectionsWithoutCertificates: true           # clientes autenticam só por senha
```

```bash
mongosh --tls --tlsCAFile ca.pem --host db01.exemplo.com -u admin -p
```

## Lista de verificação

- [ ] autorização ligada
- [ ] um usuário por aplicação, com o mínimo de permissão
- [ ] porta fechada para a Internet
- [ ] TLS no tráfego
- [ ] backup testado e protegido
- [ ] versão atualizada
