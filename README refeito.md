# VetControl — Gestão Veterinária

![JavaScript](https://img.shields.io/badge/JavaScript-ES6%2B-F7DF1E?logo=javascript&logoColor=black) ![Node.js](https://img.shields.io/badge/Node.js-Runtime-339933?logo=node.js&logoColor=white) ![Express](https://img.shields.io/badge/Express-5-333333?logo=express) ![SQLite](https://img.shields.io/badge/SQLite-Database-003B57?logo=sqlite) ![Status](https://img.shields.io/badge/Status-Protótipo%20funcional-green)

## Sobre o projeto

O **VetControl** é uma aplicação web Full Stack desenvolvida como projeto acadêmico de Análise e Desenvolvimento de Sistemas. Seu objetivo é centralizar o cadastro de animais e o registro de atendimentos veterinários, facilitando a consulta ao histórico de cada paciente.

## Funcionalidades

- Cadastro e listagem de animais, com nome, espécie, raça, idade e tutor.
- Registro de atendimentos, como consultas e vacinações.
- Consulta ao histórico individual de atendimentos.
- Validação de campos obrigatórios e identificadores.
- Persistência de dados em SQLite.

## Tecnologias utilizadas

| Camada | Tecnologias |
| --- | --- |
| Front-end | HTML5, CSS3 e JavaScript |
| Back-end | Node.js e Express 5 |
| Banco de dados | SQLite (módulo nativo `node:sqlite`) |
| Comunicação | HTTP e JSON |
| Versionamento | Git e GitHub |

## Arquitetura

```mermaid
flowchart LR
    A[Interface web] -->|HTTP / JSON| B[API Express]
    B --> C[SQLite]
    C --> B
    B --> A
```

O Express disponibiliza tanto a interface estática quanto os endpoints da API. O banco é inicializado automaticamente pelo módulo `database.js`, a partir do arquivo `schema.sql`.

## Estrutura de pastas

```text
VetControl/
├── backend/
│   ├── database.js
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
├── database/
│   ├── schema.sql
│   └── vetcontrol.db (gerado automaticamente)
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
└── README.md
```

## Instalação e execução

### Pré-requisitos

- Node.js 24 LTS ou versão mais recente compatível com `node:sqlite`.
- npm.
- Git (opcional, caso utilize o download ZIP do GitHub).

### 1. Obter o projeto

Na página do repositório, selecione **Code > Download ZIP** e extraia os arquivos. Alternativamente, clone o repositório utilizando o endereço HTTPS disponível no botão **Code**.

### 2. Instalar as dependências

Abra a pasta do projeto no VS Code e execute no terminal:

```bash
cd backend
npm install
```

### 3. Iniciar o servidor

```bash
npm start
```

No PowerShell do Windows, caso a execução de `npm.ps1` esteja bloqueada, utilize `npm.cmd install` e `npm.cmd start`.

### 4. Acessar a aplicação

Abra [http://localhost:3000](http://localhost:3000) no navegador, mantendo o servidor em execução.

## Como utilizar

1. Preencha o formulário de cadastro de um animal.
2. Confira o animal na lista de cadastrados.
3. Registre um atendimento selecionando o animal, o tipo de serviço e a data.
4. Consulte o histórico do animal para visualizar os atendimentos registrados.

## API REST

| Método | Endpoint | Descrição |
| --- | --- | --- |
| GET | `/animais` | Lista os animais cadastrados |
| POST | `/animais` | Cadastra um animal |
| POST | `/servicos` | Registra um atendimento |
| GET | `/animais/:id/servicos` | Consulta o histórico de um animal |

### Exemplo de cadastro — POST /animais

```json
{
  "nome": "Rex",
  "especie": "Cão",
  "raca": "Labrador",
  "idade": 3,
  "tutor": "Tutor fictício"
}
```

### Exemplo de atendimento — POST /servicos

```json
{
  "animal_id": 1,
  "tipo": "Consulta",
  "data_atendimento": "2026-11-18",
  "descricao": "Consulta de rotina"
}
```

O `animal_id` deve corresponder a um animal existente. A API utiliza respostas JSON e códigos HTTP como 200, 201, 400 e 404, conforme a operação.

## Banco de dados

O modelo possui duas tabelas relacionadas:

- `animais`: armazena os dados cadastrais.
- `servicos`: armazena os atendimentos, vinculados ao animal pela chave estrangeira `animal_id`.

A relação é de um para muitos: um animal pode possuir vários atendimentos. As operações parametrizadas evitam a interpolação direta dos valores nas consultas SQL.

## Testes e validação

O projeto foi desenvolvido com foco na validação manual dos fluxos de cadastro, listagem, registro de atendimentos e consulta de histórico. Ainda não possui uma suíte de testes automatizados.

## Melhorias futuras

- Autenticação e controle de acesso.
- Edição e exclusão de registros.
- Agendamento de consultas.
- Validação completa de datas.
- Testes automatizados e implantação online.

## Privacidade e limitações

Este projeto é um protótipo educacional, não um sistema pronto para uso clínico em produção. Utilize apenas dados fictícios em demonstrações. Não publique bancos com dados reais de tutores ou pacientes. A aplicação é executada localmente; o repositório GitHub disponibiliza o código-fonte, não uma instância hospedada do sistema.

---

**VetControl | Projeto acadêmico de desenvolvimento Full Stack**
