# Ai Tá Cheio? 🏋️‍♂️

**DSM-P2-G07-2025-1** - Repositório do GRUPO 07 do Projeto Interdisciplinar do 2º semestre DSM 2025/1.

**Alunos:** Juliano Ferreira Noel Lemos, Leonardo Sudario Delfino de Oliveira Flavio, Roberta Carreira Barcarollo.

## 📋 Sobre o Projeto

O **Ai Tá Cheio?** é uma aplicação web full-stack para gerenciamento de academias e verificação de ocupação em tempo real. A aplicação permite que usuários visualizem o status de ocupação das academias, façam login/cadastro e gerenciem suas contas de forma segura.

### ✨ Funcionalidades

- **🔐 Autenticação de Usuários:**
  - Cadastro seguro com criptografia de senhas
  - Login com JWT (JSON Web Token)
  - Middleware de autenticação para rotas protegidas

- **🏢 Gerenciamento de Academias:**
  - Visualização de academias cadastradas
  - Sistema de filtros por rede de academias
  - Busca por nome e localização
  - Verificação de ocupação em tempo real

- **👥 Gerenciamento de Clientes:**
  - Sistema de check-in/check-out
  - Controle de capacidade das academias
  - Histórico de usuários

### 🛠️ Stack Tecnológica

- **Frontend:** HTML5, CSS3, JavaScript Vanilla
- **Backend:** Node.js, Express.js
- **Banco de Dados:** MySQL
- **Autenticação:** JWT, bcryptjs
- **Outras:** CORS, Body-parser, Dotenv

## 🚀 Como Executar o Projeto

### Pré-requisitos

- Node.js & npm
- MySQL (local ou via serviço na nuvem)

---

## Backend Setup

### 1. **Instalar dependências:**

```bash
npm install express cors mysql2 jsonwebtoken bcryptjs body-parser dotenv
```

### 2. **Configurar banco de dados:**

Execute o script SQL no seu MySQL:

```bash
mysql -u root -p < APP.sql
```

### 3. **Configurar variáveis de ambiente:**

Crie um arquivo `.env` na pasta `backend`:

```env
PORT=5000
DB_HOST=localhost
DB_USER=seu_usuario_mysql
DB_PASSWORD=sua_senha_mysql
DB_NAME=user_db
JWT_SECRET=seu_jwt_secret_aqui
```

### 4. **Iniciar o servidor:**

```bash
node server.js
```

**O backend roda em:** http://localhost:5000

---

## Frontend Setup

### 1. **Abrir a aplicação:**

```bash
# Navegue até a pasta frontend
cd frontend

# Abra o arquivo index.html no seu navegador
# Ou use um servidor local como Live Server
```

**O frontend roda em:** http://localhost:3000 (com Live Server)

---

## 📡 Endpoints da API

### Autenticação

#### `POST /api/auth/signup`
Cadastrar um novo usuário.

**Body:**
```json
{
  "full_name": "João Silva",
  "birth_date": "1990-01-01",
  "email": "joao@email.com",
  "address": "Rua A, 123",
  "cpf": "12345678901",
  "password": "senha123"
}
```

#### `POST /api/auth/login`
Fazer login de usuário existente.

**Body:**
```json
{
  "email": "joao@email.com",
  "password": "senha123"
}
```

**Retorna:**
```json
{
  "token": "JWT_TOKEN_AQUI"
}
```

### Usuários

#### `GET /api/users`
Obter todos os usuários (protegido).

#### `POST /api/users`
Criar um novo usuário (protegido).

---

## 📁 Estrutura do Projeto

```
pi-2-semestre/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   └── userController.js
│   │   ├── middleware/
│   │   │   └── authMiddleware.js
│   │   ├── models/
│   │   │   └── User.js
│   │   └── routes/
│   │       ├── auth.js
│   │       └── users.js
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── css/
│   │   ├── auth.css
│   │   ├── index.css
│   │   └── style.css
│   ├── js/
│   │   ├── index.js
│   │   ├── login.js
│   │   ├── script.js
│   │   └── signup.js
│   ├── imagens/
│   ├── index.html
│   ├── login.html
│   └── signup.html
├── APP.sql
└── README.md
```

---

## 🔒 Notas de Segurança

- ✅ Senhas são criptografadas usando bcryptjs antes de serem salvas no banco
- ✅ JWT é usado para gerenciamento de sessão
- ✅ Tokens são armazenados no localStorage do frontend
- ✅ Todas as rotas sensíveis requerem autenticação JWT válida
- ✅ Middleware de autenticação protege endpoints críticos

---

## 📝 Como Usar a Aplicação

1. **Cadastro:**
   - Acesse a página de cadastro (`singup.html`)
   - Preencha os dados solicitados
   - Clique em "Cadastrar"

2. **Login:**
   - Acesse a página de login (`login.html`)
   - Digite email e senha
   - Clique em "Login"

3. **Verificar ocupação das academias:**
   - Acesse a página principal (`index.html`)
   - Selecione uma academia no dropdown
   - Use os filtros para refinar a busca
   - Visualize o status de ocupação em tempo real

---

## 📄 Licença

MIT

---

## 🙏 Agradecimentos

- Documentação do Express.js
- Documentação do MySQL
- Comunidade Node.js

---
