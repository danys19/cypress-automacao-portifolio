# Desafio de Automação E2E - Loja Sauce Demo 🚀

Este repositório contém um projeto de automação de testes de ponta a ponta (End-to-End) desenvolvido com fins de portfólio. O objetivo principal é demonstrar a aplicação de boas práticas de engenharia de software na garantia da qualidade e testes funcionais ágeis.

O fluxo automatizado cobre o cenário crítico de um e-commerce: **Autenticação (Login) -> Seleção de Produto -> Adição ao Carrinho -> Fluxo de Checkout -> Confirmação de Pagamento com Sucesso**.

---

## 🛠️ Arquitetura e Boas Práticas Aplicadas

Para elevar o nível de maturidade técnica e manutenibilidade do projeto, a estrutura foi desenhada utilizando conceitos consolidados de mercado:

*   **Page Objects Pattern (PoP):** Toda a interação com a interface gráfica e o mapeamento de seletores foram isolados em classes específicas ('LoginPage' e 'ProdutosPage'). Isso garante que os scripts de teste fiquem limpos, legíveis e fáceis de manter caso o layout mude.
*   **Seletores Robustos e Estáveis:** Foram priorizados atributos nativos estáveis (`data-test`), evitando o uso de XPaths frágeis ou classes CSS que quebram facilmente a automação durante alterações no desenvolvimento.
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
   git clone https://github.com
   ```
2. **Entre na pasta do projeto:**
   ```bash
   cd cypress-automacao-portfolio
   ```
3. **Instale as dependências necessárias (Cypress):**
   ```bash
   npm install
   ```
4. **Abra a interface gráfica do Cypress para rodar os testes:**
   ```bash
   npx cypress open
   ```
