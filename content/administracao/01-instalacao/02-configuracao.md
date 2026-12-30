+++
title = "Configuração"
weight = 2
description = "mongod.conf e ajustes do sistema operacional."
+++

## /etc/mongod.conf

```yaml
storage:
  dbPath: /var/lib/mongodb
  wiredTiger:
    engineConfig:
      cacheSizeGB: 2          # padrão: 50% de (RAM - 1 GB)
systemLog:
  destination: file
  path: /var/log/mongodb/mongod.log
  logAppend: true
net:
  port: 27017
  bindIp: 127.0.0.1           # acrescente o IP interno para acesso remoto
processManagement:
  timeZoneInfo: /usr/share/zoneinfo
security:
  authorization: enabled      # só depois de criar o usuário administrador
```

Depois de alterar: `sudo systemctl restart mongod` e confira o log em caso de erro.

## Sistema operacional

| Item | Recomendação |
|---|---|
| Sistema de arquivos | **XFS** para o `dbPath` |
| *Transparent Huge Pages* | **habilitado** a partir do MongoDB 8.0 (nas versões antigas, o contrário) |
| `vm.swappiness` | `1` (ou `0`) |
| `vm.max_map_count` | ao menos o dobro do máximo de conexões esperado |
| Limite de arquivos abertos | `64000` (o serviço do pacote já configura) |
| Relógio | sincronizado por NTP em todos os membros |

```bash
printf 'vm.swappiness = 1\nvm.max_map_count = 262144\n' | sudo tee /etc/sysctl.d/99-mongodb.conf
sudo sysctl --system
```

O MongoDB usa a memória livre como cache. Dê a ele um servidor (ou VM) **dedicado**; em
containers, limite a memória e ajuste o `cacheSizeGB`.

O log avisa sobre ajustes faltando: veja em `db.adminCommand({ getLog: "startupWarnings" })`.
