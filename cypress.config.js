const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      // Configuração para desacelerar todos os comandos na tela de execução
      on('before:browser:launch', (browser = {}, launchOptions) => {
        if (browser.family === 'chromium' && browser.name !== 'electron') {
          launchOptions.args.push('--disable-features=PasswordLeakDetection');
          launchOptions.args.push('--password-store=basic');
          return launchOptions;
        }
      });
    },
  },
  // Adiciona atraso em milissegundos entre cada ação do Cypress
  env: {
    // Caso use alguma biblioteca de terceiros, mas o método nativo abaixo é mais limpo
  }
});