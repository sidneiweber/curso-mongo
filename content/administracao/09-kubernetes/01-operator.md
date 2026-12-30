+++
title = "MongoDB Controllers for Kubernetes"
weight = 1
description = "Instalando o operator e criando um replica set."
+++

Um banco em Kubernetes precisa de identidade estável, volumes e uma ordem certa para
configurar e atualizar. O **operator** oficial cuida disso a partir de um recurso
`MongoDBCommunity`.

## Laboratório

Com [kind](https://kind.sigs.k8s.io/), `kubectl` e Helm (use um Kubernetes recente):

```bash
kind create cluster --name mongo
kubectl create namespace mongodb
helm upgrade --install mongodb-kubernetes-operator \
  oci://quay.io/mongodb/helm-charts/mongodb-kubernetes --namespace mongodb
kubectl -n mongodb rollout status deploy/mongodb-kubernetes-operator

kubectl -n mongodb apply -f lab/kubernetes.yaml
kubectl -n mongodb get mongodbcommunity,pods -w
```

Quando a fase for `Running`, há três pods. Conectando:

```bash
kubectl -n mongodb exec -it curso-mongo-0 -c mongod -- mongosh -u admin -p --authenticationDatabase admin
```

O operator também cria um *Secret* com a string de conexão para as aplicações:

```bash
kubectl -n mongodb get secret curso-mongo-admin-admin \
  -o jsonpath='{.data.connectionString\.standard}' | base64 -d
```

## Cuidados em produção

- defina `requests` e `limits` e um `StorageClass` rápido;
- espalhe os pods por nós e zonas diferentes;
- configure TLS;
- o operator **não faz backup**: planeje-o à parte.

Ao terminar: `kind delete cluster --name mongo`.
