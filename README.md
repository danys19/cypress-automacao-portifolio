# Desafio de Automação E2E - Loja Sauce Demo 🚀

Este repositório contém um projeto de automação de testes de ponta a ponta (End-to-End) desenvolvido com fins de portfólio. O objetivo principal é demonstrar a aplicação de boas práticas de engenharia de software na garantia da qualidade e testes funcionais ágeis.

A cobertura de testes foi desenhada para validar desde a jornada principal de conversão do e-commerce até fluxos complexos de segurança, regras de negócio e persistência de dados, divididos em **06 cenários contínuos**.

---

## 📋 Cenários de Teste Mapeados (01 ao 06)

Os testes estão divididos estrategicamente em dois arquivos de execução:
1. `fluxo_compra.cy.js`: Focado na jornada inicial e autenticação.
2. `checkout.cy.js`: Focado em fluxos avançados de sacola, segurança de dados e sessão.

*   **Cenário 01:** Realizar login com usuário válido.
*   **Cenário 02:** Realizar compra de produto de ponta a ponta.
*   **Cenário 03:** Realizar login com senha incorreta (Fluxo Negativo).
*   **Cenário 04:** Validação de Checkout com Campos em Branco (Fluxo de Exceção).
*   **Cenário 05:** Adição, Remoção e Esvaziamento do Carrinho de Compras.
*   **Cenário 06:** Persistência do Carrinho após ciclo de Logout e Login (Validação de Sessão).

---

## 📸 Evidências Visuais da Jornada

Abaixo estão os registros visuais capturados durante a execução automática do robô Cypress comprovando as asserções:

| Cenário de Teste | Descrição do Passo | Evidência Visual |
| :--- | :--- | :--- |
| **Cenário 01: Login** | Autenticação realizada com sucesso e tela de produtos apresentada | <img src="docs/screenshots/01-login-sucesso.png" width="230"> |
| **Cenário 02: Checkout** | Fluxo caminho feliz finalizado até a tela de agradecimento | <img src="docs/screenshots/02-compra-finalizada.png" width="230"> |
| **Cenário 03: Segurança** | Alerta vermelho disparado ao tentar usar senha incorreta | <img src="docs/screenshots/03-erro-senha-invalida.png" width="230"> |
| **Cenário 04: Exceção** | Sistema bloqueia avanço por falta de dados obrigatórios | <img src="docs/screenshots/04-erro-checkout-vazio.png" width="230"> |
| **Cenários 05 e 06: Sessão** | Carrinho aberto provando a persistência do produto após realizar login novamente | <img src="docs/screenshots/05-carrinho-persistente.png" width="230"> |

---

## 🛠️ Arquitetura e Boas Práticas Aplicadas

Para elevar o nível de maturidade técnica e manutenibilidade do projeto, a estrutura foi desenhada utilizando conceitos consolidados de mercado:

*   **Page Object Model (POM):** Toda a interação com a interface gráfica e o mapeamento de seletores foram isolados em classes de suporte específicas (`LoginPage.js`, `ProdutosPage.js` e `CheckoutPage.js`). Isso garante o desacoplamento e impede a duplicação de código (*DRY*).
*   **Seletores Robustos e Estáveis:** Foram priorizados atributos nativos e dedicados a testes (`data-test`), evitando o uso de XPaths frágeis ou classes CSS que quebram facilmente a automação durante alterações no desenvolvimento.
*   **Simulação de Comportamento Real (Human-like Interaction):** O projeto foi configurado com atrasos cirúrgicos e simulação realista de digitação (`delay`), ideal para auditorias visuais, gravações e apresentações de conformidade funcional em entrevistas técnicas.

---

## 💻 Tecnologias Utilizadas

*   **Framework de Testes:** Cypress (Versão Atual)
*   **Linguagem:** JavaScript / Node.js
*   **Navegador Recomendado:** Electron (Mecanismo Chromium isolado, ideal para pipeline e testes livres de pop-ups de segurança nativos do Chrome)

---

## 🏃 Como Executar o Projeto Localmente

Caso queira clonar o projeto e rodar a automação na sua máquina, siga os comandos abaixo:

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/daniela-goncalves/cypress-automacao-portifolio
   ```
2. **Entre na pasta do projeto:**
   ```bash
   cd CYPRESS-AUTOMACAO-PORTFOLIO
   ```
3. **Instale as dependências necessárias (Cypress):**
   ```bash
   npm install
   ```
4. **Abra a interface gráfica do Cypress para rodar os testes:**
   ```bash
   npx cypress open
   ```
5. **Ou execute os testes em modo Headless pelo terminal:**
   ```bash
   npx cypress run
   ```
