// CAMINHO DO ARQUIVO NO VS CODE: cypress/support/pages/CheckoutPage.js

export class CheckoutPage {
    elementos = {
      campoUsuario: () => cy.get('[data-test="username"]'),
      campoSenha: () => cy.get('[data-test="password"]'),
      botaoLogin: () => cy.get('[data-test="login-button"]'),
      botaoAddCarrinho: () => cy.get('[data-test="add-to-cart-sauce-labs-backpack"]'),
      iconeCarrinho: () => cy.get('[data-test="shopping-cart-link"]'),
      marcadorCarrinho: () => cy.get('[data-test="shopping-cart-badge"]'),
      botaoCheckout: () => cy.get('[data-test="checkout"]'),
      botaoContinue: () => cy.get('[data-test="continue"]'),
      mensagemErro: () => cy.get('[data-test="error"]'),
      botaoRemover: () => cy.get('[data-test="remove-sauce-labs-backpack"]'),
      botaoMenuLateral: () => cy.get('#react-burger-menu-btn'),
      linkLogout: () => cy.get('[data-test="logout-sidebar-link"]')
    }
  
    fazerLogin(usuario, senha) {
        // O delay de 150ms faz o robô simular a digitação humana letra por letra
        this.elementos.campoUsuario().type(usuario, { delay: 150 })
        this.elementos.campoSenha().type(senha, { delay: 150 })
        this.elementos.botaoLogin().click()
      }
  
    adicionarProdutoAoCarrinho() {
      this.elementos.botaoAddCarrinho().click()
    }
  
    irParaOCarrinho() {
      this.elementos.iconeCarrinho().click()
    }
  
    removerProdutoDoCarrinho() {
      this.elementos.botaoRemover().click()
    }
  
    avancarParaCheckout() {
      this.elementos.botaoCheckout().click()
    }
  
    clicarEmContinuar() {
      this.elementos.botaoContinue().click()
    }
  
    fazerLogout() {
      this.elementos.botaoMenuLateral().click()
      this.elementos.linkLogout().click()
    }
  }