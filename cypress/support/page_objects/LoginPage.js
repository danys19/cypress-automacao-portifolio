class LoginPage {
    acessarSite() {
      cy.visit('https://saucedemo.com');
    }
  
    preencherLogin(usuario, senha) {
      // O delay de 150ms faz as letras aparecerem devagar
      cy.get('[data-test="username"]').type(usuario, { delay: 150 });
      cy.get('[data-test="password"]').type(senha, { delay: 150 });
    }
  
    clicarNoBotaoLogin() {
      cy.get('[data-test="login-button"]').click();
    }
  }
  export default new LoginPage();