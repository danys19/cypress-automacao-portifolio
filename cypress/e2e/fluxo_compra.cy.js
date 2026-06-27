import LoginPage from '../support/page_objects/LoginPage';
import ProdutosPage from '../support/page_objects/ProdutosPage';
import CheckoutPage from '../support/pages/CheckoutPage'; // 🔑 Caminho corrigido aqui!

// Cria a instância de forma global para usar nos cenários 04, 05 e 06
 const checkoutPage = new CheckoutPage(); 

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

    it('Cenário 04: Validação de Checkout com Campos em Branco (Fluxo de Exceção)', () => {
      LoginPage.acessarSite();
      LoginPage.preencherLogin('standard_user', 'secret_sauce');
      LoginPage.clicarNoBotaoLogin();
  
      // Usando sua ProdutosPage para interagir com o carrinho antes do checkout
      ProdutosPage.adicionarProdutoAoCarrinho(); 
      ProdutosPage.irParaOCarrinho();
  
      // Entrando no fluxo exclusivo da CheckoutPage
      checkoutPage.avancarParaCheckout();
      checkoutPage.clicarEmContinuar();
      cy.wait(1000);
  
      checkoutPage.elementos.mensagemErro()
        .should('be.visible')
        .and('contain', 'Error: First Name is required');
      cy.wait(1000);
    });
  
    // Cenário 05: Adição, Remoção e Esvaziamento do Carrinho
    it('Cenário 05: Adição, Remoção e Esvaziamento do Carrinho', () => {
      LoginPage.acessarSite();
      LoginPage.preencherLogin('standard_user', 'secret_sauce');
      LoginPage.clicarNoBotaoLogin();
  
      checkoutPage.adicionarProdutoAoCarrinho();
      checkoutPage.elementos.marcadorCarrinho().should('have.text', '1');
      cy.wait(1000);
      
      checkoutPage.irParaOCarrinho();
      checkoutPage.removerProdutoDoCarrinho();
      checkoutPage.elementos.marcadorCarrinho().should('not.exist');
      cy.wait(1000);
    });
  
    // Cenário 06: Persistência do Carrinho após Logout e Login (Sessão)
    it('Cenário 06: Persistência do Carrinho após Logout e Login (Sessão)', () => {
      LoginPage.acessarSite();
      LoginPage.preencherLogin('standard_user', 'secret_sauce');
      LoginPage.clicarNoBotaoLogin();
  
      checkoutPage.adicionarProdutoAoCarrinho();
      checkoutPage.fazerLogout();
      cy.wait(1000);
  
      cy.url().should('include', 'saucedemo.com');
      cy.wait(1000);
  
      LoginPage.preencherLogin('standard_user', 'secret_sauce');
      LoginPage.clicarNoBotaoLogin();
  
      checkoutPage.elementos.marcadorCarrinho().should('have.text', '1');
      cy.wait(1000);
  
      checkoutPage.irParaOCarrinho(); 
      cy.wait(1000);                  
  
      cy.get('.inventory_item_name')
        .should('be.visible')
        .and('have.text', 'Sauce Labs Backpack');
    });
    
  
  }); 