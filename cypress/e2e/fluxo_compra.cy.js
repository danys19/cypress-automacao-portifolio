import LoginPage from '../support/page_objects/LoginPage';
import ProdutosPage from '../support/page_objects/ProdutosPage';

describe('Fluxo de Compra E2E - Loja Sauce Demo', () => {
  
  // Cenário 01 - Realizar login com usuário 
  it('Deve realizar o login, adicionar produto, preencher dados de pagamento e finalizar a compra', () => {
    LoginPage.acessarSite();
    cy.wait(1500);
    LoginPage.preencherLogin('standard_user', 'secret_sauce');
    cy.wait(1500);
    LoginPage.clicarNoBotaoLogin();
    cy.wait(1500);
    cy.url().should('include', '/inventory.html');

    //Cenário 02 - Realizar compra de produto
    ProdutosPage.adicionarProdutoAoCarrinho();
    cy.wait(1500);
    ProdutosPage.irParaOCarrinho();
    cy.wait(1500);
    cy.url().should('include', '/cart.html');
    cy.wait(1500);
    cy.get('[data-test="inventory-item-name"]').should('have.text', 'Sauce Labs Backpack');

    ProdutosPage.clicarEmCheckout();
    cy.wait(1500);
    cy.url().should('include', '/checkout-step-one.html');
    
    
    ProdutosPage.preencherDadosEntrega('Daniela', 'Gonçalves', '70000000');
    cy.wait(1500);
    cy.url().should('include', '/checkout-step-two.html');
    cy.wait(1500);

    ProdutosPage.finalizarPagamento();

    cy.url().should('include', '/checkout-complete.html');
    cy.get('[data-test="complete-header"]').should('have.text', 'Thank you for your order!');
    cy.wait(1500);
  });

  // Cenário 03 - Realizar login com senha incorreta
  it('Deve exibir mensagem de erro ao tentar logar com uma senha incorreta', () => {
    LoginPage.acessarSite();
    cy.wait(1500); // Pausa para ver a tela carregada
    
    LoginPage.preencherLogin('standard_user', 'senha_errada_123');
    cy.wait(1500); // Pausa para ver a senha incorreta digitada na caixa de texto
    
    LoginPage.clicarNoBotaoLogin();
    cy.wait(1500); // Pausa para assistir o disparo do erro pelo sistema

    // VALIDAÇÕES
    cy.url().should('not.include', '/inventory.html'); 
    cy.get('[data-test="error"]').should('be.visible');
    cy.get('[data-test="error"]').should(
      'contain.text', 
      'Epic sadface: Username and password do not match any user in this service'
    );
    cy.wait(2000); // Pausa final para conferir a mensagem de erro vermelha na tela
  });

});