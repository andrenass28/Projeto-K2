describe('Adicionar Lista', () => {
  it('deve adicionar item na lista', () => {
    // Faz login antes de iniciar o fluxo de lista
    cy.login();

    // Pesquisa pelo produto Logitech e abre a tela de detalhes
    cy.get('[data-testid="pesquisar"]').type('Logitech');
    cy.get('[data-testid="botaoPesquisar"]').click();
    cy.get('.card-link').click();

    // Adiciona na lista e ajusta a quantidade
    cy.get('[data-testid="adicionarNaLista"]').click();
    cy.get('[data-testid="product-increase-quantity"]').click().click();
    cy.get('[data-testid="adicionar carrinho"]').click();

    // Valida que o item foi adicionado na lista de produtos
    cy.visit('https://front.serverest.dev/minhaListaDeProdutos');
    cy.contains('Logitech').should('be.visible');

    // Limpa a lista e valida que o item não está mais visível
    cy.get('[data-testid="limparLista"]').click();
    cy.visit('https://front.serverest.dev/minhaListaDeProdutos');
    cy.contains('Logitech').should('not.exist');
  });

  it('deve adicionar item na lista de forma rapida', () => {
    // Faz login e acessa a home para fluxo rápido de busca
    cy.login();
    cy.visit('https://front.serverest.dev/home');

    // Pesquisa por Samsung e adiciona o primeiro resultado na lista
    cy.get('[data-testid="pesquisar"]').type('Samsung');
    cy.get('[data-testid="botaoPesquisar"]').click();
    cy.get('[data-testid="adicionarNaLista"]').first().click();
    cy.get('[data-testid="adicionar carrinho"]').click();

    // Valida a presença do item na lista de produtos
    cy.visit('https://front.serverest.dev/minhaListaDeProdutos');
    cy.contains('Samsung').should('be.visible');

    // Limpa a lista, realiza logout e valida redirecionamento
    cy.get('[data-testid="limparLista"]').click();
    cy.get('[data-testid="logout"]').click();
    cy.url().should('eq', 'https://front.serverest.dev/login');
  });
});
