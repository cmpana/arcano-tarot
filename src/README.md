#  CLI Tarot - Arcano Pessoal

Uma aplicação de linha de comando (CLI) interativa para calcular e revelar o Arcano Pessoal do Tarot com base na data de nascimento do usuário, incluindo histórico e persistência de dados em banco local.

##  Como Executar
### Instalação
1. Clone o repositório ou baixe os arquivos do projeto.
2. Abra o terminal na pasta raiz e instale as dependências essenciais:
\`\`\`bash
npm install
\`\`\`

### Rodando a Aplicação
Para iniciar o menu interativo e inicializar o banco de dados local automaticamente, execute o comando:
\`\`\`bash
npx tsx src/index.ts
\`\`\`

##  Tecnologias e Bibliotecas Utilizadas
* **Node.js & TypeScript:** Estrutura base e tipagem estrita para maior segurança do código.
* **SQLite:** Banco de dados relacional embarcado em arquivo local (sem necessidade de servidor externo).
* **Inquirer.js:** Construção da interface e dos menus de múltipla escolha diretamente no terminal.
