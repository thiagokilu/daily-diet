# 🥗 Daily Diet API

O **Daily Diet** é uma API REST desenvolvida para gerenciamento de alimentação e acompanhamento nutricional. A aplicação permite cadastrar usuários e registrar refeições, armazenando informações como quantidade, calorias, proteínas, carboidratos e gorduras.

O projeto utiliza Node.js, TypeScript e Fastify, com autenticação JWT e persistência de dados utilizando Prisma ORM e SQLite.

## ✨ Funcionalidades

### 👤 Usuários
- Cadastro de usuários.
- Autenticação com e-mail e senha.
- Criptografia de senhas utilizando bcrypt.
- Consulta de informações do usuário autenticado.
- Exclusão de conta.
- Proteção de rotas com JWT.

### 🍽️ Registro de refeições
- Cadastro de refeições.
- Listagem das refeições do usuário autenticado.
- Atualização de informações nutricionais.
- Exclusão de refeições.
- Associação das refeições ao usuário responsável.

### 📊 Informações nutricionais

Cada refeição pode armazenar:

- Nome do alimento ou refeição.
- Quantidade consumida.
- Unidade de medida (g, ml, entre outras).
- Calorias.
- Proteínas.
- Carboidratos.
- Gorduras.

## 🛠️ Tecnologias utilizadas

- **Node.js** — Ambiente de execução.
- **TypeScript** — Tipagem estática.
- **Fastify** — Framework para construção da API REST.
- **Prisma ORM** — Mapeamento objeto-relacional.
- **SQLite** — Banco de dados.
- **JWT** — Autenticação e autorização.
- **bcrypt** — Criptografia de senhas.
- **Zod** — Validação de dados.
- **Vitest** — Testes automatizados.
- **Supertest** — Testes HTTP.
- **dotenv** — Gerenciamento de variáveis de ambiente.
- **tsup** — Build da aplicação.

## 🔐 Segurança

- Autenticação utilizando JSON Web Token.
- Senhas armazenadas com hash utilizando bcrypt.
- Validação de entradas com Zod.
- Middleware de autenticação para proteção de rotas.
- Isolamento dos registros de refeições por usuário.

## 🚀 Como executar o projeto

### Pré-requisitos

- Node.js 18 ou superior.
- npm.

### 1. Clone o repositório

```bash
git clone https://github.com/thiagokilu/daily-diet.git
```

### 2. Acesse a pasta

```bash
cd daily-diet
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
NODE_ENV=development
JWT_SECRET=sua_chave_secreta
DATABASE_URL="file:./dev.db"
```

### 5. Execute as migrações do Prisma

```bash
npx prisma migrate deploy
```

### 6. Inicie o servidor

```bash
npm run dev
```

A API estará disponível em:

```text
http://localhost:3000
```

## 📡 Endpoints

As rotas são organizadas por usuários e registros de refeições.

| Método | Endpoint | Descrição | Autenticação |
|---|---|---|---|
| POST | `/user/createuser` | Cadastrar usuário | Não |
| POST | `/user/login` | Realizar login | Não |
| GET | `/user/getuser` | Consultar usuário | Sim |
| DELETE | `/user/deleteuser` | Excluir usuário | Sim |
| POST | `/mealLog/createmeal` | Cadastrar refeição | Sim |
| GET | `/mealLog/getmeal` | Listar refeições | Sim |
| PATCH | `/mealLog/updatemeal/:mealId` | Atualizar refeição | Sim |
| DELETE | `/mealLog/deletemeal/:mealId` | Excluir refeição | Sim |

## 🧪 Testes

O projeto utiliza Vitest e Supertest para testes automatizados.

Para executar os testes:

```bash
npm test
```

## 📦 Scripts disponíveis

| Comando | Descrição |
|---|---|
| `npm run dev` | Inicia o servidor em desenvolvimento. |
| `npm run build` | Compila a aplicação. |
| `npm start` | Executa a aplicação compilada. |
| `npm test` | Executa os testes automatizados. |
| `npm run lint` | Executa o ESLint. |
| `npm run knex` | Disponibiliza o comando CLI do Knex. |

## 📁 Estrutura do projeto

```text
daily-diet/
├── prisma/
│   ├── migrations/         # Migrações do banco
│   └── schema.prisma       # Modelagem de dados
├── src/
│   ├── env/                # Validação de variáveis
│   ├── lib/                # Configuração do Prisma
│   ├── middlewares/        # Middlewares de autenticação
│   ├── models/             # Modelos da aplicação
│   ├── routes/
│   │   ├── mealLog/        # Rotas de refeições
│   │   └── user/           # Rotas de usuários
│   ├── schemas/             # Schemas de validação
│   ├── types/               # Tipagens personalizadas
│   ├── app.ts               # Configuração do Fastify
│   └── server.ts            # Inicialização do servidor
├── tests/                   # Testes automatizados
├── package.json
└── tsconfig.json
```

## 👨‍💻 Autor

Desenvolvido por **Thiago Alexandre**.

- GitHub: [@thiagokilu](https://github.com/thiagokilu)
- Repositório: [Daily Diet](https://github.com/thiagokilu/daily-diet)

---

⭐ Desenvolvido com Node.js, TypeScript e Fastify.
