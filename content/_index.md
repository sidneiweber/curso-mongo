+++
title = "Curso MongoDB"
type = "home"
description = "Curso de MongoDB em trilhas: fundamentos, desenvolvimento e administração."
+++

Material de estudo de **MongoDB** organizado em trilhas: do primeiro documento inserido até
um cluster replicado, protegido e com backup. Ao final você será capaz de:

- **consultar e alterar** dados com segurança no `mongosh`;
- **modelar** documentos pensando em como a aplicação os usa;
- escrever **agregações**, inclusive com junções (`$lookup`);
- descobrir por que uma consulta está **lenta** e resolver com índices;
- **migrar** dados de um banco relacional;
- administrar **autenticação, backup, replica set e sharding**.

{{% notice tip "Como usar este material" %}}
Suba o [laboratório]({{% relref "/fundamentos/02-laboratorio" %}}), carregue a base de exemplo
`loja` e **digite os comandos**. Sempre que um exemplo alterar os dados e você quiser voltar
ao início, rode o script de carga de novo.
{{% /notice %}}

## Trilhas

| Trilha | Para quem | Conteúdo |
|---|---|---|
| [Fundamentos]({{% relref "/fundamentos" %}}) | Quem nunca usou MongoDB | NoSQL e documentos, laboratório, CRUD, consultas, arrays, exercícios |
| [Desenvolvimento]({{% relref "/desenvolvimento" %}}) | Quem constrói aplicações | Modelagem, índices, aggregation, transações, drivers, migração do MySQL, GridFS, Atlas e busca, projeto final |
| [Administração]({{% relref "/administracao" %}}) | Quem mantém o banco no ar | Instalação, segurança e LGPD, backup, monitoramento, replica set, sharding, atualização, diagnóstico, Kubernetes |

**Pré-requisitos:** uso básico do terminal e noções de banco de dados. Se precisar revisar o
terminal, veja o [Curso Linux](https://cursolinux.sidneiweber.com.br/). Os exemplos usam
**MongoDB 8**.

## Material de apoio

Artigos, repositórios e o livro usados como base estão em
[referências]({{% relref "/referencias" %}}).
