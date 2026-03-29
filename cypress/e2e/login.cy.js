describe('Login com falha', () => {
  it('deve exibir erro com email incorreto', () => {
    cy.visit('https://front.serverest.dev/login');
    cy.get('[data-testid=email]').type('andre@teste.com.br');
    cy.get('[data-testid=senha]').type('123456');
    cy.get('[data-testid=entrar]').click();
    cy.contains('Email e/ou senha inválidos').should('be.visible');
  });

  it('deve exibir erro com senha incorreta', () => {
    cy.visit('https://front.serverest.dev/login');
    cy.get('[data-testid=email]').type('andre@teste.com');
    cy.get('[data-testid=senha]').type('123');
    cy.get('[data-testid=entrar]').click();
    cy.contains('Email e/ou senha inválidos').should('be.visible');
  });
});

describe('Login com sucesso', () => {
  it('deve logar com usuário válido', () => {
    cy.visit('https://front.serverest.dev/login');
    cy.get('[data-testid=email]').type('andre@teste.com');
    cy.get('[data-testid=senha]').type('123456');
    cy.get('[data-testid=entrar]').click();
    cy.contains('Email e/ou senha inválidos').should('not.exist');
    // Validação de sucesso: verifica se redirecionou para a home
    cy.url().should('eq', 'https://front.serverest.dev/home');
    cy.contains('Produtos').should('be.visible');
  });
});
