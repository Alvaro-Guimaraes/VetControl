VETCONTROL - SISTEMA WEB DE GESTAO VETERINARIA
UNIMAR - Projeto Integrador Extensionista ADS 3
Conclusao: 23 de novembro de 2026 | Marilia - SP

DESCRICAO
Sistema web para cadastrar animais, registrar atendimentos e consultar historico veterinario.

ESTRUTURA
frontend/  - HTML, CSS e JavaScript da interface
backend/   - servidor Express, configuracao npm e API
database/  - esquema SQL e banco SQLite
documentacao.pdf - relatorio tecnico com capturas de tela
README.txt - instrucoes de uso

REQUISITOS
Node.js compativel com o modulo nativo node:sqlite (recomendado Node.js 22.13+ ou 24+).

COMO EXECUTAR NO WINDOWS
1. Extraia o arquivo ZIP em uma pasta.
2. Abra o terminal nessa pasta e entre em backend:
   cd backend
3. Instale as dependencias:
   npm.cmd install
4. Inicie o servidor:
   npm.cmd start
5. Abra http://localhost:3000 no navegador.
6. Para encerrar, pressione Ctrl+C no terminal.

FUNCIONALIDADES
- Cadastrar animais e seus tutores.
- Listar animais cadastrados.
- Registrar atendimentos veterinarios.
- Consultar historico de atendimentos por animal.

ROTAS
GET  /animais
POST /animais
POST /servicos
GET  /animais/:id/servicos

OBSERVACOES
O banco de dados inclui registros demonstrativos de teste.
O projeto nao necessita da pasta node_modules no ZIP; execute npm.cmd install.
