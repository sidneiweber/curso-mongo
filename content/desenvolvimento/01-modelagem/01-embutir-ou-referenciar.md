+++
title = "Embutir ou referenciar"
weight = 1
description = "A principal decisão de modelagem."
+++

> Dados que são **usados juntos** devem ser **guardados juntos**.

## Embutir

```javascript
// cliente com endereços dentro
{ _id: 1, nome: "Ana", enderecos: [ { tipo: "casa", cidade: "Curitiba" } ] }
```

Uma leitura traz tudo e a gravação é atômica.

## Referenciar

```javascript
// pedido aponta para o cliente
{ _id: 1001, cliente_id: 1, total: 420 }
```

Sem repetição, mas exige outra consulta ou um [`$lookup`]({{% relref "/desenvolvimento/03-aggregation/02-lookup" %}}).

## Como decidir

| Pergunta | Embutir | Referenciar |
|---|---|---|
| São lidos juntos? | sim | raramente |
| Quantos são? | poucos, com limite | muitos ou sem limite |
| Mudam com que frequência? | pouco | muito |
| São consultados sozinhos? | não | sim |

- **um para um** e **um para poucos**: embuta;
- **um para muitos**: referência no lado "muitos" (`pedidos.cliente_id`);
- **muitos para muitos**: array de referências do lado mais usado (`aluno.cursos: [ids]`).

{{% notice warning "Arrays sem limite" %}}
Não embuta algo que cresce para sempre (comentários de um post popular, logs de um
dispositivo). O documento incha, as atualizações ficam caras e há o limite de **16 MB**.
{{% /notice %}}

## Duplicar de propósito

Na base `loja`, o item do pedido repete `nome` e `preco` do produto. Isso é intencional: o
pedido precisa registrar **o preço da época da compra**, e a tela do pedido não precisa de
junção. Ao duplicar um dado, decida: ele é uma **foto histórica** ou precisa ser **atualizado**
quando a origem mudar?
