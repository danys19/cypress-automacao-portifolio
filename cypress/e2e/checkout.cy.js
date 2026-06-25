// CAMINHO DO ARQUIVO NO VS CODE: cypress/e2e/checkout.cy.js

import { CheckoutPage } from '../support/pages/CheckoutPage'

const checkoutPage = new CheckoutPage()

describe('Fluxo de Checkout e Carrinho - Sauce Demo', () => {

  beforeEach(() => {
    cy.visit('https://saucedemo.com')
  })

  it('Cenário 04: Validação de Checkout com Campos em Branco (Fluxo de Exceção)', () => {
    checkoutPage.fazerLogin('standard_user', 'secret_sauce')
    checkoutPage.adicionarProdutoAoCarrinho()
    checkoutPage.irParaOCarrinho()
    checkoutPage.avancarParaCheckout()
    checkoutPage.clicarEmContinuar()
    cy.wait(1000)

    checkoutPage.elementos.mensagemErro()
      .should('be.visible')
      .and('contain', 'Error: First Name is required')
      cy.wait(1000)
  })

  it('Cenário 05: Adição, Remoção e Esvaziamento do Carrinho', () => {
    checkoutPage.fazerLogin('standard_user', 'secret_sauce')
    checkoutPage.adicionarProdutoAoCarrinho()
    checkoutPage.elementos.marcadorCarrinho().should('have.text', '1')
    cy.wait(1000)
    
    checkoutPage.irParaOCarrinho()
    checkoutPage.removerProdutoDoCarrinho()
    checkoutPage.elementos.marcadorCarrinho().should('not.exist')
    cy.wait(1000)
  })

  it('Cenário 06: Persistência do Carrinho após Logout e Login (Sessão)', () => {
    checkoutPage.fazerLogin('standard_user', 'secret_sauce')
    checkoutPage.adicionarProdutoAoCarrinho()
    checkoutPage.fazerLogout()
    cy.wait(1000)

    cy.url().should('include', 'saucedemo.com')
    cy.wait(1000)

    checkoutPage.fazerLogin('standard_user', 'secret_sauce')
    checkoutPage.elementos.marcadorCarrinho().should('have.text', '1')
    cy.wait(1000)

    checkoutPage.irParaOCarrinho() // Clica no ícone do carrinho
    cy.wait(1000)                  // Pequena pausa opcional para você ver a tela mudar

    // Valida se o texto do produto dentro da lista do carrinho é a mochila
    cy.get('.inventory_item_name')
      .should('be.visible')
      .and('have.text', 'Sauce Labs Backpack')
  })
  })
