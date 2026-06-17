const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      on('before:browser:launch', (browser = {}, launchOptions) => {
        if (browser.family === 'chromium' && browser.name !== 'electron') {
          // Desativa o pop-up de vazamento de senhas e gerenciadores nativos
          launchOptions.args.push('--disable-features=PasswordLeakDetection');
          launchOptions.args.push('--password-store=basic');
          return launchOptions;
        }
      });
    },
  },
});