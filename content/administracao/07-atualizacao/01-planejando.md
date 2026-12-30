+++
title = "Planejando"
weight = 1
description = "Caminho de atualização, FCV e volta atrás."
+++

## Regras

- Suba **uma versão suportada por vez**. Para o 9.0, parta do 8.0 ou do 8.3; do 7.0, passe
  antes pelo 8.0.
- Leia as *release notes* e as **mudanças de compatibilidade** da versão de destino.
- Confira se os **drivers** e as *database tools* suportam a nova versão.
- Ensaie em homologação e tenha **backup testado**.

## Feature Compatibility Version (FCV)

O FCV controla quais recursos gravam dados incompatíveis com a versão anterior. Depois de
trocar os binários, o banco continua com o FCV antigo até você mudar:

```js
db.adminCommand({ getParameter: 1, featureCompatibilityVersion: 1 })
```

Deixe o sistema rodar alguns dias na versão nova **antes** de elevar o FCV. Enquanto ele não
sobe, voltar atrás é bem mais simples; depois, é preciso baixar o FCV e remover o que for
incompatível. O procedimento de *downgrade* tem restrições por versão — leia a documentação
antes de precisar dele.
