import LoginPage from '../support/page_objects/LoginPage';
import ProdutosPage from '../support/page_objects/ProdutosPage';

describe('Fluxo de Compra E2E - Loja Sauce Demo (Modo Demonstração)', () => {
  
  it('Deve realizar o login, adicionar produto, preencher dados de pagamento e finalizar a compra com pausas visíveis', () => {
    // 1. Ações de Login com pausas para visualização
    LoginPage.acessarSite();
    cy.wait(1500); // Pausa de 1,5 segundos para ver a tela de login vazia
    
    LoginPage.preencherLogin('standard_user', 'secret_sauce');
    cy.wait(1500); // Pausa para ver o usuário e senha preenchidos antes de clicar
    
    LoginPage.clicarNoBotaoLogin();
    cy.url().should('include', '/inventory.html');
    cy.wait(1500); // Pausa para ver a vitrine de produtos carregada

    // 2. Ações do Carrinho
    ProdutosPage.adicionarProdutoAoCarrinho();
    cy.wait(1500); // Pausa para visualizar o botão mudando para "Remove" e o ícone do carrinho atualizando
    
    ProdutosPage.irParaOCarrinho();
    cy.url().should('include', '/cart.html');
    cy.get('[data-test="inventory-item-name"]').should('have.text', 'Sauce Labs Backpack');
    cy.wait(1500); // Pausa para conferir o item dentro do carrinho

    // 3. Processo de Checkout e Dados Pessoais
    ProdutosPage.clicarEmCheckout();
    cy.url().should('include', '/checkout-step-one.html');
    cy.wait(1000); // Pausa com o formulário em branco
    
    ProdutosPage.preencherDadosEntrega('Daniela', 'Gonçalves', '70000000');
    cy.wait(2000); // Pausa longa para ler os dados preenchidos na tela antes do clique interno
    
    cy.url().should('include', '/checkout-step-two.html');
    cy.wait(2000); // Pausa na tela de revisão do pagamento e valores totais

    ProdutosPage.finalizarPagamento();

    // 4. Validação Final de Compra Concluída
    cy.url().should('include', '/checkout-complete.html');
    cy.get('[data-test="complete-header"]').should('have.text', 'Thank you for your order!');
    //cy.wait(3000); // Pausa final para contemplar a tela de sucesso
  });

});