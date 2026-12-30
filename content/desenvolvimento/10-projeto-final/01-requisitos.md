+++
title = "O desafio"
weight = 1
description = "O que construir."
+++

Construa uma pequena **API de loja** sobre um MongoDB preparado como em produção. Tente antes
de ler a solução.

## Requisitos

1. Replica set de **três membros** com *keyfile* e autenticação.
2. Usuários separados para administração, aplicação e backup, cada um com o mínimo de acesso.
3. Validação de esquema: preço e estoque nunca negativos.
4. `GET /produtos`, `POST /pedidos` e `GET /relatorio`.
5. Criar pedido baixa o estoque em uma **transação**; sem estoque, responde `409`.
6. Índice para listar os pedidos de um cliente.
7. A API continua funcionando se o primário cair.
8. Backup que você **restaurou** para conferir.
9. Nenhuma senha no repositório.
