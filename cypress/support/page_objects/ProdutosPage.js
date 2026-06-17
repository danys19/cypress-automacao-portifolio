class ProdutosPage {
    adicionarProdutoAoCarrinho() {
      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click();
    }
  
    irParaOCarrinho() {
      cy.get('[data-test="shopping-cart-link"]').click();
    }
  
    clicarEmCheckout() {
      cy.get('[data-test="checkout"]').click();
    }
  
    preencherDadosEntrega(nome, sobrenome, cep) {
      cy.get('[data-test="firstName"]').type(nome);
      cy.get('[data-test="lastName"]').type(sobrenome);
      cy.get('[data-test="postalCode"]').type(cep);
      cy.get('[data-test="continue"]').click();
    }
  
    finalizarPagamento() {
      cy.get('[data-test="finish"]').click();
    }
  }
  export default new ProdutosPage();