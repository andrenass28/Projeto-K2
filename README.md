# Projeto K2 front

Este projeto utiliza Cypress para automação de testes end-to-end no site https://front.serverest.dev.

## Estrutura Atual

- Pasta de testes: cypress/e2e
- Comando customizado: cypress/support/commands.js
- Configuração Cypress: cypress.config.js

Specs atuais:

- login.cy.js
  - Login com falha (email inválido)
  - Login com falha (senha inválida)
  - Login com sucesso (valida redirecionamento para https://front.serverest.dev/home)

- adicionarLista.cy.js
  - Cenário completo: pesquisa Logitech, adiciona na lista/carrinho, valida presença na lista e limpeza
  - Cenário rápido: pesquisa Samsung, adiciona na lista/carrinho, valida presença na lista, limpa lista e faz logout

## Login Reutilizável

O projeto possui um comando customizado de login:

- cy.login()

Esse comando:

- abre a tela de login
- preenche credenciais fixas
- clica em entrar
- valida redirecionamento para https://front.serverest.dev/home

Credenciais usadas:

- Usuário: andre@teste.com
- Senha: 123456

## Como Executar

1. Instalar dependências

```bash
npm install
```

2. Executar todos os testes

```bash
npx cypress run
```

3. Executar Cypress em modo interativo

```bash
npx cypress open
```

4. Executar apenas login

```bash
npx cypress run --spec cypress/e2e/login.cy.js
```

5. Executar apenas adicionar lista

```bash
npx cypress run --spec cypress/e2e/adicionarLista.cy.js
```
